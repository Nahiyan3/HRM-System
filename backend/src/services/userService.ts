
import bcrypt from "bcrypt";

import type {
    User,
    CreateUserInput,
    EmployeeUser
} from "../types/userTypes.js";

import {
    createUser as createUserRepository,
    getUserByEmail as getUserByEmailRepository,
    getUserById as getUserByIdRepository,
    getEmployeeById as getEmployeeByIdRepository,
    getUserByEmployeeId as getUserByEmployeeIdRepository,
    getAllEmployeeUsers as getAllEmployeeUsersRepository,
    updateUserPassword as updateUserPasswordRepository
} from "../repositories/userRepository.js";

import { AppError } from "../utils/appError.js";

export const createUser = async (
    userData: CreateUserInput
): Promise<User> => {
    if (
        typeof userData.password !== "string" ||
        userData.password.length < 8
    ) {
        throw new AppError(
            "Password must be at least 8 characters.",
            400
        );
    }

    const passwordHash = await bcrypt.hash(userData.password, 10);

    return createUserRepository(
        userData.email,
        passwordHash,
        userData.role,
        userData.employee_id ?? null
    );
};

export const getUserByEmail = async (
    email: string
): Promise<User | null> => {
    return getUserByEmailRepository(email);
};

export const getUserById = async (
    id: number
): Promise<User | null> => {
    return getUserByIdRepository(id);
};

export const getEmployeeById = async (
    employeeId: number
): Promise<boolean> => {
    return getEmployeeByIdRepository(employeeId);
};

export const getUserByEmployeeId = async (
    employeeId: number
): Promise<User | null> => {
    return getUserByEmployeeIdRepository(employeeId);
};

export const getAllEmployeeUsers = async (): Promise<EmployeeUser[]> => {
    return getAllEmployeeUsersRepository();
};

export const updateUserPassword = async (
    userId: number,
    newPassword: string
): Promise<boolean> => {
    if (
        typeof newPassword !== "string" ||
        newPassword.length < 8
    ) {
        throw new AppError(
            "Password must be at least 8 characters.",
            400
        );
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);

    return updateUserPasswordRepository(userId, passwordHash);
};

export const verifyUserPassword = async (
    userId: number,
    currentPassword: string
): Promise<boolean> => {
    const user = await getUserById(userId);

    if (!user) {
        return false;
    }

    return bcrypt.compare(currentPassword, user.password_hash);
};

export const changeOwnPassword = async (
    userId: number,
    currentPassword: string,
    newPassword: string
): Promise<string> => {
    const passwordIsCorrect = await verifyUserPassword(
        userId,
        currentPassword
    );

    if (!passwordIsCorrect) {
        throw new AppError("Current password is incorrect.", 400);
    }

    if (currentPassword === newPassword) {
        throw new AppError(
            "New password must be different from the current password.",
            400
        );
    }

    await updateUserPassword(userId, newPassword);

    return "Password changed successfully!";
};
