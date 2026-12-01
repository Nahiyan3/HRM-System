import type {
    LoginInput,
    LoginResponse,
    RegisterAdminInput
} from "../types/auth";

import apiClient from "./apiClient";

export const login = async (
    loginData: LoginInput
): Promise<LoginResponse> => {
    return apiClient.request<LoginResponse>(
        "/auth/login",
        {
            method: "POST",
            body: JSON.stringify(loginData)
        },
        false
    );
};

export const registerAdmin = async (
    registrationData: RegisterAdminInput
): Promise<{ message: string }> => {
    return apiClient.request<{ message: string }>(
        "/auth/register-admin",
        {
            method: "POST",
            body: JSON.stringify(registrationData)
        },
        false
    );
};

export const logout = async (): Promise<void> => {
    await apiClient.request("/auth/logout", {
        method: "POST"
    });
};