import express from "express";
const router = express.Router();
export default router;

import { searchIngredients } from "#db/queries/ingredients";

router.route("/").get(async (req, res) => {
  res.send(await searchIngredients(req.query.search));
});