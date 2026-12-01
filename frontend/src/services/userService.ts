
import type {
    CreateUserInput,
    EmployeeUser
} from "../types/auth";

import apiClient from "./apiClient";

export const createUser = async (
    userData: CreateUserInput
) => {
    return apiClient.request("/users", {
        method: "POST",
        body: JSON.stringify(userData)
    });
};

export const getAllEmployeeUsers = async (): Promise<EmployeeUser[]> => {
    const result = await apiClient.request<{
        message: string;
        data: EmployeeUser[];
    }>("/users");

    return result.data;
};

export const resetUserPassword = async (
    userId: number,
    newPassword: string
): Promise<void> => {
    await apiClient.request(`/users/${userId}/password`, {
        method: "PUT",
        body: JSON.stringify({ newPassword })
    });
};

export const changeOwnPassword = async (
    currentPassword: string,
    newPassword: string
): Promise<void> => {
    await apiClient.request("/users/change-password", {
        method: "PUT",
        body: JSON.stringify({
            currentPassword,
            newPassword
        })
    });
};
