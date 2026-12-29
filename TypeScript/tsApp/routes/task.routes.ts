import { Router } from "express";
import * as controller from "../controllers/task.controller";
import { createTaskSchema, updateTaskSchema } from "../schemas/task.schema";
import { validate } from "../middlewares/validate";
import { wrapAsync } from "../middlewares/wrapAsync";

const router = Router();

router.post("/", validate(createTaskSchema), wrapAsync(controller.createTask));
router.get("/", wrapAsync(controller.getTasks));
router.get("/:id", wrapAsync(controller.getTask));
router.patch("/:id", validate(updateTaskSchema), wrapAsync(controller.updateTask));
router.delete("/:id", wrapAsync(controller.deleteTask));

export default router;