import db from "#db/client";
import { findOrCreateIngredient } from "#db/queries/ingredients";

export const RECIPE_SUMMARY_SQL = `
  SELECT
    r.id, r.title, r.description, r.servings, r.prep_minutes, r.cook_minutes, r.is_public,
    u.username AS author,
    COALESCE(
      (SELECT json_agg(t.name ORDER BY t.name)
       FROM recipe_tags rt JOIN tags t ON t.id = rt.tag_id
       WHERE rt.recipe_id = r.id),
      '[]'
    ) AS tags
  FROM recipes r
  JOIN users u ON u.id = r.user_id
`;

export async function getRecipes({ search, tag, ingredient }) {
  const sql = `
    ${RECIPE_SUMMARY_SQL}
    WHERE r.is_public
      AND ($1::text IS NULL
        OR r.title ILIKE '%' || $1::text || '%'
        OR r.description ILIKE '%' || $1::text || '%')
      AND ($2::text IS NULL OR EXISTS (
        SELECT 1 FROM recipe_tags rt JOIN tags t ON t.id = rt.tag_id
        WHERE rt.recipe_id = r.id AND t.name = $2::text
      ))
      AND ($3::text IS NULL OR EXISTS (
        SELECT 1 FROM recipe_ingredients ri JOIN ingredients i ON i.id = ri.ingredient_id
        WHERE ri.recipe_id = r.id AND i.name ILIKE '%' || $3::text || '%'
      ))
    ORDER BY r.created_at DESC
  `;
  const { rows } = await db.query(sql, [search || null, tag || null, ingredient || null]);
  return rows;
}

export async function getRecipesByUserId(userId) {
  const sql = `${RECIPE_SUMMARY_SQL} WHERE r.user_id = $1 ORDER BY r.created_at DESC`;
  const { rows } = await db.query(sql, [userId]);
  return rows;
}

export async function getRecipeById(id) {
  const sql = `
    SELECT
      r.*,
      u.username AS author,
      COALESCE(
        (SELECT json_agg(json_build_object(
            'ingredientId', i.id, 'name', i.name,
            'quantity', ri.quantity, 'unit', ri.unit, 'note', ri.note
          ) ORDER BY ri.id)
         FROM recipe_ingredients ri JOIN ingredients i ON i.id = ri.ingredient_id
         WHERE ri.recipe_id = r.id),
        '[]'
      ) AS ingredients,
      COALESCE(
        (SELECT json_agg(t.name ORDER BY t.name)
         FROM recipe_tags rt JOIN tags t ON t.id = rt.tag_id
         WHERE rt.recipe_id = r.id),
        '[]'
      ) AS tags
    FROM recipes r
    JOIN users u ON u.id = r.user_id
    WHERE r.id = $1
  `;
  const {
    rows: [recipe],
  } = await db.query(sql, [id]);
  return recipe;
}

export async function createRecipe(userId, recipe) {
  try {
    await db.query("BEGIN");
    const sql = `
      INSERT INTO recipes
        (user_id, title, description, instructions, servings, prep_minutes, cook_minutes, is_public)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING id
    `;
    const {
      rows: [{ id }],
    } = await db.query(sql, [userId, ...recipeColumnValues(recipe)]);
    await saveIngredientsAndTags(id, recipe);
    await db.query("COMMIT");
    return getRecipeById(id);
  } catch (error) {
    await db.query("ROLLBACK");
    throw error;
  }
}

export async function updateRecipe(id, recipe) {
  try {
    await db.query("BEGIN");
    const sql = `
      UPDATE recipes
      SET title = $2, description = $3, instructions = $4, servings = $5,
          prep_minutes = $6, cook_minutes = $7, is_public = $8
      WHERE id = $1
    `;
    await db.query(sql, [id, ...recipeColumnValues(recipe)]);
    await db.query("DELETE FROM recipe_ingredients WHERE recipe_id = $1", [id]);
    await db.query("DELETE FROM recipe_tags WHERE recipe_id = $1", [id]);
    await saveIngredientsAndTags(id, recipe);
    await db.query("COMMIT");
    return getRecipeById(id);
  } catch (error) {
    await db.query("ROLLBACK");
    throw error;
  }
}

export async function deleteRecipe(id) {
  await db.query("DELETE FROM recipes WHERE id = $1", [id]);
}

function recipeColumnValues(recipe) {
  return [
    recipe.title,
    recipe.description || null,
    recipe.instructions,
    recipe.servings,
    recipe.prepMinutes ?? null,
    recipe.cookMinutes ?? null,
    recipe.isPublic ?? true,
  ];
}

async function saveIngredientsAndTags(recipeId, { ingredients, tags }) {
  for (const { name, quantity, unit, note } of ingredients) {
    const ingredientId = await findOrCreateIngredient(name);
    await db.query(
      `INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit, note)
       VALUES ($1, $2, $3, $4, $5)`,
      [recipeId, ingredientId, quantity, unit, note || null],
    );
  }
  for (const tagName of tags) {
    await db.query(
      "INSERT INTO recipe_tags (recipe_id, tag_id) SELECT $1, id FROM tags WHERE name = $2",
      [recipeId, tagName],
    );
  }
}