import express from "express";
const router = express.Router();
export default router;

import { addFavorite, getFavoriteRecipes, removeFavorite } from "#db/queries/favorites";
import { getRecipeById, getRecipesByUserId } from "#db/queries/recipes";
import requireUser from "#middleware/requireUser";

router.use(requireUser);

router.route("/recipes").get(async (req, res) => {
  res.send(await getRecipesByUserId(req.user.id));
});

router.route("/favorites").get(async (req, res) => {
  res.send(await getFavoriteRecipes(req.user.id));
});

router
  .route("/favorites/:recipeId")
  .post(async (req, res) => {
    const { recipeId } = req.params;
    if (!/^\d+$/.test(recipeId)) return res.status(404).send("Recipe not found.");

    const recipe = await getRecipeById(recipeId);
    if (!recipe || (!recipe.is_public && recipe.user_id !== req.user.id)) {
      return res.status(404).send("Recipe not found.");
    }
    await addFavorite(req.user.id, recipeId);
    res.sendStatus(201);
  })

  .delete(async (req, res) => {
    await removeFavorite(req.user.id, req.params.recipeId);
    res.sendStatus(204);
  });