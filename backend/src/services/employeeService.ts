
import type {
    CreateEmployeeInput,
    Employee,
    UpdateEmployeeInput
} from "../types/employeeTypes.js";

import {
    createEmployee as createEmployeeRepository,
    getAllEmployees as getAllEmployeesRepository,
    getEmployeeById as getEmployeeByIdRepository,
    updateEmployee as updateEmployeeRepository,
    deleteEmployee as deleteEmployeeRepository,
    updateOwnProfile as updateOwnProfileRepository,
    getTotalEmployeeCount as getTotalEmployeeCountRepository,
    getEmployeeCountBySection as getEmployeeCountBySectionRepository,
    getEmployeesWithoutAccounts as getEmployeesWithoutAccountsRepository
} from "../repositories/employeeRepository.js";

export const createEmployee = async (
    employeeData: CreateEmployeeInput
) => {
    return createEmployeeRepository(employeeData);
};

export const getAllEmployees = async (): Promise<Employee[]> => {
    return getAllEmployeesRepository();
};

export const getEmployeeById = async (
    id: number
): Promise<Employee | null> => {
    return getEmployeeByIdRepository(id);
};

export const updateEmployee = async (
    id: number,
    employeeData: UpdateEmployeeInput
): Promise<Employee | null> => {
    return updateEmployeeRepository(id, employeeData);
};

export const deleteEmployee = async (
    id: number
): Promise<Employee | null> => {
    return deleteEmployeeRepository(id);
};

export const updateOwnProfile = async (
    id: number,
    profileData: {
        phone: string | null;
        address: string | null;
        profile_picture: string | null;
    }
): Promise<Employee | null> => {
    return updateOwnProfileRepository(id, profileData);
};

export const getTotalEmployeeCount = async (): Promise<number> => {
    return getTotalEmployeeCountRepository();
};

export const getEmployeeCountBySection = async () => {
    return getEmployeeCountBySectionRepository();
};

export const getEmployeesWithoutAccounts = async () => {
    return getEmployeesWithoutAccountsRepository();
};
