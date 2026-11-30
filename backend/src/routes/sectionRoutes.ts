
import express from "express";
import { param } from "express-validator";

import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";

import {
    createSectionController,
    getAllSectionsController,
    getSectionByIdController,
    updateSectionController,
    deleteSectionController
} from "../controllers/sectionController.js";

const router = express.Router();

// All section routes require authentication and ADMIN role.
router.use(authMiddleware, roleMiddleware("ADMIN"));

router.post("/", createSectionController);

router.get("/", getAllSectionsController);

// Get section by ID.
router.get(
    "/:id",
    param("id").isInt({ min: 1 }),
    validateRequest,
    getSectionByIdController
);

// Update section.
router.put(
    "/:id",
    param("id").isInt({ min: 1 }),
    validateRequest,
    updateSectionController
);

// Delete section.
router.delete(
    "/:id",
    param("id").isInt({ min: 1 }),
    validateRequest,
    deleteSectionController
);

export default router;
