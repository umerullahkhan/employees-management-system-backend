import express from "express";

import {
    createEmployeeController,
    getEmployeeController,
    deleteEmployeeController,
    updateSalaryController,
    getSearchController
} from "../controllers/employee.controller";
import { updateTaskController } from "../controllers/task.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { adminMiddleware } from "../middlewares/admin.middleware";
import { validateCreateEmployee, validateDeleteEmployee } from "../middlewares/validateEmployee";
import { getPendingTasksController } from "../controllers/task.controller";

const router = express.Router();

router.post(
    "/employees",
    authMiddleware,
    validateCreateEmployee,
    createEmployeeController
);


router.get(
    "/employees",
    authMiddleware,
    getEmployeeController,
    getPendingTasksController
);


router.delete(
    "/employees/:id",
    authMiddleware,
    validateDeleteEmployee,
    deleteEmployeeController
);

router.delete(
    "/employees",
    authMiddleware,
    validateDeleteEmployee,
    deleteEmployeeController
);

router.patch(
    "/employees/salary",
    authMiddleware,
    updateSalaryController
);

router.patch(
    "/employees/task/:id",
    authMiddleware,
    updateTaskController
)

router.post(
    "/employees/search",
    authMiddleware,
    adminMiddleware,
    getSearchController
)

export default router;