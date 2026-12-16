import db from "#db/client";
import { RECIPE_SUMMARY_SQL } from "#db/queries/recipes";

export async function getFavoriteRecipes(userId) {
  const sql = `
    ${RECIPE_SUMMARY_SQL}
    JOIN favorites f ON f.recipe_id = r.id
    WHERE f.user_id = $1 AND (r.is_public OR r.user_id = $1)
    ORDER BY f.created_at DESC
  `;
  const { rows } = await db.query(sql, [userId]);
  return rows;
}

export async function addFavorite(userId, recipeId) {
  await db.query(
    "INSERT INTO favorites (user_id, recipe_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
    [userId, recipeId],
  );
}

export async function removeFavorite(userId, recipeId) {
  await db.query("DELETE FROM favorites WHERE user_id = $1 AND recipe_id = $2", [userId, recipeId]);
}