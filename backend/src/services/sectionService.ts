
import type {
    Section,
    CreateSectionInput,
    UpdateSectionInput
} from "../types/sectionTypes.js";

import {
    createSection as createSectionRepository,
    getAllSections as getAllSectionsRepository,
    getSectionById as getSectionByIdRepository,
    updateSection as updateSectionRepository,
    deleteSection as deleteSectionRepository
} from "../repositories/sectionRepository.js";

export const createSection = async (
    sectionData: CreateSectionInput
): Promise<Section> => {
    return createSectionRepository(sectionData);
};

export const getAllSections = async (): Promise<Section[]> => {
    return getAllSectionsRepository();
};

export const getSectionById = async (
    id: number
): Promise<Section | null> => {
    return getSectionByIdRepository(id);
};

export const updateSection = async (
    id: number,
    sectionData: UpdateSectionInput
): Promise<Section | null> => {
    return updateSectionRepository(id, sectionData);
};

export const deleteSection = async (
    id: number
): Promise<Section | null> => {
    return deleteSectionRepository(id);
};
