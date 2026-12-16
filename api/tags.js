import express from "express";
const router = express.Router();
export default router;

import { getTags } from "#db/queries/tags";

router.route("/").get(async (req, res) => {
  res.send(await getTags());
});