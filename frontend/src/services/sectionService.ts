
import type {
    Section,
    CreateSectionInput,
    UpdateSectionInput
} from "../types/section";

import apiClient from "./apiClient";

export const getAllSections = async (): Promise<Section[]> => {
    const result = await apiClient.request<{
        message: string;
        data: Section[];
    }>("/sections");

    return result.data;
};

export const createSection = async (
    sectionData: CreateSectionInput
): Promise<void> => {
    await apiClient.request("/sections", {
        method: "POST",
        body: JSON.stringify(sectionData)
    });
};

export const getSectionById = async (
    id: number
): Promise<Section> => {
    const result = await apiClient.request<{
        message: string;
        data: Section;
    }>(`/sections/${id}`);

    return result.data;
};

export const updateSection = async (
    id: number,
    sectionData: UpdateSectionInput
): Promise<void> => {
    await apiClient.request(`/sections/${id}`, {
        method: "PUT",
        body: JSON.stringify(sectionData)
    });
};

export const deleteSection = async (id: number): Promise<void> => {
    await apiClient.request(`/sections/${id}`, {
        method: "DELETE"
    });
};
