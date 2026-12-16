import express from "express";
const router = express.Router();
export default router;

import {
  createRecipe,
  deleteRecipe,
  getRecipeById,
  getRecipes,
  updateRecipe,
} from "#db/queries/recipes";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";

const RECIPE_FIELDS = ["title", "instructions", "servings", "ingredients", "tags"];

router
  .route("/")
  
  .get(async (req, res) => {
    const { search, tag, ingredient } = req.query;
    res.send(await getRecipes({ search, tag, ingredient }));
  })

  .post(requireUser, requireBody(RECIPE_FIELDS), async (req, res) => {
    const recipe = await createRecipe(req.user.id, req.body);
    res.status(201).send(recipe);
  });

router.param("id", async (req, res, next, id) => {
  if (!/^\d+$/.test(id)) return res.status(404).send("Recipe not found.");

  const recipe = await getRecipeById(id);
  const isOwner = Boolean(recipe) && req.user?.id === recipe.user_id;
  if (!recipe || (!recipe.is_public && !isOwner)) {
    return res.status(404).send("Recipe not found.");
  }

  req.recipe = recipe;
  req.isOwner = isOwner;
  next();
});

function requireOwner(req, res, next) {
  if (!req.isOwner) return res.status(403).send("Only the recipe's author can do that.");
  next();
}

router
  .route("/:id")
  .get((req, res) => res.send(req.recipe))
  .put(requireUser, requireOwner, requireBody(RECIPE_FIELDS), async (req, res) => {
    res.send(await updateRecipe(req.recipe.id, req.body));
  })
  .delete(requireUser, requireOwner, async (req, res) => {
    await deleteRecipe(req.recipe.id);
    res.sendStatus(204);
  });