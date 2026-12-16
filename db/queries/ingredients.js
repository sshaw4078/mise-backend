import db from "#db/client";

export async function searchIngredients(search) {
  const sql = `
    SELECT id, name
    FROM ingredients
    WHERE $1::text IS NULL OR name ILIKE '%' || $1::text || '%'
    ORDER BY name
    LIMIT 20
  `;
  const { rows } = await db.query(sql, [search || null]);
  return rows;
}

export async function findOrCreateIngredient(name) {
  const sql = `
    INSERT INTO ingredients (name)
    VALUES ($1)
    ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
    RETURNING id
  `;
  const {
    rows: [ingredient],
  } = await db.query(sql, [name.trim().toLowerCase()]);
  return ingredient.id;
}