import { Router } from "express";
import { param } from "express-validator";

import {
    createEmployeeController,
    getAllEmployeesController,
    getEmployeeByIdController,
    updateEmployeeController,
    deleteEmployeeController,
    updateOwnProfileController,
    getEmployeeStatisticsController,
    getEmployeesWithoutAccountsController
} from "../controllers/employeeController.js";

import { validateRequest } from "../middleware/validateRequest.js";
import {
    createEmployeeValidation,
    updateEmployeeValidation
} from "../middleware/employeeValidation.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import { employeeAccessMiddleware } from "../middleware/employeeAccessMiddleware.js";

const router = Router();

// All employee routes require authentication.
router.use(authMiddleware);

// Admin-only routes.
router.post(
    "/",
    roleMiddleware("ADMIN"),
    createEmployeeValidation,
    validateRequest,
    createEmployeeController
);

router.get(
    "/",
    roleMiddleware("ADMIN"),
    getAllEmployeesController
);

router.put(
    "/my-profile",
    roleMiddleware("EMPLOYEE"),
    updateOwnProfileController
);

router.get(
    "/statistics",
    roleMiddleware("ADMIN"),
    getEmployeeStatisticsController
);

router.get(
    "/without-accounts",
    roleMiddleware("ADMIN"),
    getEmployeesWithoutAccountsController
);

// Update employee.
router.put(
    "/:id",
    roleMiddleware("ADMIN"),
    param("id").isInt({ min: 1 }),
    updateEmployeeValidation,
    validateRequest,
    updateEmployeeController
);

// Delete employee.
router.delete(
    "/:id",
    roleMiddleware("ADMIN"),
    param("id").isInt({ min: 1 }),
    validateRequest,
    deleteEmployeeController
);

// Admins can view any profile.
// Employees can only view their own profile.
router.get(
    "/:id",
    param("id").isInt({ min: 1 }),
    validateRequest,
    employeeAccessMiddleware,
    getEmployeeByIdController
);

export default router;