
import pool from "../config/db.js";

import type {
    User,
    EmployeeUser
} from "../types/userTypes.js";

import {
    CREATE_USER_QUERY,
    GET_USER_BY_EMAIL_QUERY,
    GET_USER_BY_ID_QUERY,
    GET_EMPLOYEE_BY_ID_QUERY,
    GET_USER_BY_EMPLOYEE_ID_QUERY,
    GET_ALL_EMPLOYEE_USERS_QUERY,
    UPDATE_USER_PASSWORD_QUERY
} from "../queries/userQueries.js";

import { AppError } from "../utils/appError.js";

export const createUser = async (
    email: string,
    passwordHash: string,
    role: string,
    employeeId: number | null
): Promise<User> => {
    try {
        const result = await pool.query<User>(
            CREATE_USER_QUERY,
            [
                email,
                passwordHash,
                role,
                employeeId
            ]
        );

        return result.rows[0];
    } catch (error: unknown) {
        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "23505"
        ) {
            throw new AppError(
                "An account with this email already exists.",
                409
            );
        }

        throw error;
    }
};

export const getUserByEmail = async (
    email: string
): Promise<User | null> => {
    const result = await pool.query<User>(
        GET_USER_BY_EMAIL_QUERY,
        [email]
    );

    return result.rows[0] ?? null;
};

export const getUserById = async (
    id: number
): Promise<User | null> => {
    const result = await pool.query<User>(
        GET_USER_BY_ID_QUERY,
        [id]
    );

    return result.rows[0] ?? null;
};

export const getEmployeeById = async (
    employeeId: number
): Promise<boolean> => {
    const result = await pool.query(
        GET_EMPLOYEE_BY_ID_QUERY,
        [employeeId]
    );

    return result.rows.length > 0;
};

export const getUserByEmployeeId = async (
    employeeId: number
): Promise<User | null> => {
    const result = await pool.query<User>(
        GET_USER_BY_EMPLOYEE_ID_QUERY,
        [employeeId]
    );

    return result.rows[0] ?? null;
};

export const getAllEmployeeUsers = async (): Promise<EmployeeUser[]> => {
    const result = await pool.query<EmployeeUser>(
        GET_ALL_EMPLOYEE_USERS_QUERY
    );

    return result.rows;
};

export const updateUserPassword = async (
    userId: number,
    passwordHash: string
): Promise<boolean> => {
    const result = await pool.query(
        UPDATE_USER_PASSWORD_QUERY,
        [passwordHash, userId]
    );

    return result.rows.length > 0;
};
