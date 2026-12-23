import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {adminMiddleware} from "../middlewares/admin.middleware";
import {
    createTaskController,
    // getPendingTasksController,
    updateTaskController
} from "../controllers/task.controller";
import validateTaskUpdate from "../middlewares/validate.task";

const router = express.Router()

router.post(
    "/task",
    authMiddleware,
    adminMiddleware,
    validateTaskUpdate,
    createTaskController
)

// router.patch(
//     "/task/:id",
//     authMiddleware,
//     updateTaskController
// )

export default router