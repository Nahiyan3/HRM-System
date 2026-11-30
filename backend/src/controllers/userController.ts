
import type { Request, Response } from "express";

import {
    createUser,
    getEmployeeById,
    getUserByEmployeeId,
    getAllEmployeeUsers,
    updateUserPassword,
    changeOwnPassword
} from "../services/userService.js";

import type { CreateUserInput } from "../types/userTypes.js";
import { AppError } from "../utils/appError.js";

export const createUserController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const employeeId = Number(req.body.employee_id);

    // Check whether the employee exists.
    const employeeExists = await getEmployeeById(employeeId);

    if (!employeeExists) {
        throw new AppError("Employee not found.", 404);
    }

    // Check whether the employee already has an account.
    const existingUser = await getUserByEmployeeId(employeeId);

    if (existingUser) {
        throw new AppError(
            "This employee already has an account.",
            409
        );
    }

    // Always create an EMPLOYEE account.
    const user = await createUser({
        ...req.body,
        role: "EMPLOYEE"
    } as CreateUserInput);

    res.status(201).json({
        message: "User account created successfully!",
        data: {
            id: user.id,
            email: user.email,
            role: user.role,
            employee_id: user.employee_id
        }
    });
};

export const getAllEmployeeUsersController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const users = await getAllEmployeeUsers();

    res.status(200).json({
        message: "Employee accounts retrieved successfully!",
        data: users
    });
};

export const resetUserPasswordController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const userId = Number(req.params.id);
    const { newPassword } = req.body;

    const updated = await updateUserPassword(
        userId,
        newPassword
    );

    if (!updated) {
        throw new AppError("User account not found.", 404);
    }

    res.status(200).json({
        message: "Employee password reset successfully!"
    });
};

export const changeOwnPasswordController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const userId = req.user?.userId;

    if (!userId) {
        throw new AppError("Authentication required.", 401);
    }

    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
        throw new AppError(
            "Current password and new password are required.",
            400
        );
    }

    if (
        typeof newPassword !== "string" ||
        newPassword.length < 8
    ) {
        throw new AppError(
            "New password must be at least 8 characters long.",
            400
        );
    }

    const message = await changeOwnPassword(
        userId,
        currentPassword,
        newPassword
    );

    res.status(200).json({
        message
    });
};
