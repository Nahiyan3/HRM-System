import { Request, Response } from "express";
import {
    createSection,
    getAllSections,
    getSectionById,
    updateSection,
    deleteSection
} from "../services/sectionService.js";

import type {
    CreateSectionInput,
    UpdateSectionInput
} from "../types/sectionTypes.js";

import { AppError } from "../utils/appError.js";

export const createSectionController = async (
    req: Request,
    res: Response
) => {
    const sectionData: CreateSectionInput = req.body;

    const section = await createSection(sectionData);

    res.status(201).json({
        message: "Section created successfully!",
        data: section
    });
};

export const getAllSectionsController = async (
    req: Request,
    res: Response
) => {
    const sections = await getAllSections();

    res.status(200).json(sections);
};

export const getSectionByIdController = async (
    req: Request,
    res: Response
) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new AppError("Invalid section ID.", 400);
    }

    const section = await getSectionById(id);

    if (!section) {
        throw new AppError("Section not found.", 404);
    }

    res.status(200).json({
        message: "Section retrieved successfully!",
        data: section
    });
};

export const updateSectionController = async (
    req: Request,
    res: Response
) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new AppError("Invalid section ID.", 400);
    }

    const sectionData: UpdateSectionInput = req.body;

    const section = await updateSection(id, sectionData);

    if (!section) {
        throw new AppError("Section not found.", 404);
    }

    res.status(200).json({
        message: "Section updated successfully!",
        data: section
    });
};

export const deleteSectionController = async (
    req: Request,
    res: Response
) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new AppError("Invalid section ID.", 400);
    }

    const section = await deleteSection(id);

    if (!section) {
        throw new AppError("Section not found.", 404);
    }

    res.status(200).json({
        message: "Section deleted successfully!",
        data: section
    });
};