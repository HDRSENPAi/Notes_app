import express from "express";
import * as controller from "../controllers/controllers.js";

export const router = express.Router();

router.route("/").get(controller.getNotes).post(controller.createNote);
router
  .route("/:id")
  .get(controller.getSingleNote)
  .put(controller.updateNote)
  .delete(controller.deleteNote);

export default router;
