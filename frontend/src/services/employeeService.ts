
import type {
    Employee,
    CreateEmployeeInput,
    UpdateEmployeeInput,
    EmployeeWithoutAccount
} from "../types/employee";

import apiClient from "./apiClient";

export const getAllEmployees = async (): Promise<Employee[]> => {
    const result = await apiClient.request<{
        message: string;
        data: Employee[];
    }>("/employees");

    return result.data;
};
export const createEmployee = async (
    employeeData: CreateEmployeeInput
): Promise<void> => {
    await apiClient.request("/employees", {
        method: "POST",
        body: JSON.stringify(employeeData)
    });
};

export const getEmployeeById = async (
    id: number
): Promise<Employee> => {
    const result = await apiClient.request<{
        message: string;
        data: Employee;
    }>(`/employees/${id}`);

    return result.data;
};

export const updateEmployee = async (
    id: number,
    employeeData: UpdateEmployeeInput
): Promise<void> => {
    await apiClient.request(`/employees/${id}`, {
        method: "PUT",
        body: JSON.stringify(employeeData)
    });
};

export const deleteEmployee = async (id: number): Promise<void> => {
    await apiClient.request(`/employees/${id}`, {
        method: "DELETE"
    });
};

export const updateOwnProfile = async (
    profileData: {
        phone: string | null;
        address: string | null;
        profile_picture: string | null;
    }
): Promise<void> => {
    await apiClient.request("/employees/my-profile", {
        method: "PUT",
        body: JSON.stringify(profileData)
    });
};

export interface EmployeeStatistics {
    totalEmployees: number;
    employeesBySection: {
        section_id: number;
        section_name: string;
        employee_count: string;
    }[];
}

export const getEmployeeStatistics = async (): Promise<EmployeeStatistics> => {
    const result = await apiClient.request<{
        message: string;
        data: EmployeeStatistics;
    }>("/employees/statistics");

    return result.data;
};

export const getEmployeesWithoutAccounts = async (): Promise<EmployeeWithoutAccount[]> => {
    const result = await apiClient.request<{
        message: string;
        data: EmployeeWithoutAccount[];
    }>("/employees/without-accounts");

    return result.data;
};
