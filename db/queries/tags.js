import db from "#db/client";

export async function getTags() {
  const { rows } = await db.query("SELECT id, name FROM tags ORDER BY name");
  return rows;
}