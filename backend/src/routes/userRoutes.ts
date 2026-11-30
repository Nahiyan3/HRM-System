
import { Router } from "express";
import { param } from "express-validator";

import {
    createUserController,
    getAllEmployeeUsersController,
    resetUserPasswordController,
    changeOwnPasswordController
} from "../controllers/userController.js";

import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();

// All routes require authentication.
router.use(authMiddleware);

// Employee changes their own password.
router.put(
    "/change-password",
    roleMiddleware("EMPLOYEE"),
    changeOwnPasswordController
);

// Admin-only account management.
router.post(
    "/",
    roleMiddleware("ADMIN"),
    createUserController
);

router.get(
    "/",
    roleMiddleware("ADMIN"),
    getAllEmployeeUsersController
);

// Admin resets an employee's password.
router.put(
    "/:id/password",
    roleMiddleware("ADMIN"),
    param("id").isInt({ min: 1 }),
    validateRequest,
    resetUserPasswordController
);

export default router;
