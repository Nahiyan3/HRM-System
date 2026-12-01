import { Request, Response } from "express";
import {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee,
    updateOwnProfile,
    getEmployeeCountBySection,
    getTotalEmployeeCount,
    getEmployeesWithoutAccounts
} from "../services/employeeService.js";

import { AppError } from "../utils/appError.js";

export const createEmployeeController = async (
    req: Request,
    res: Response
) => {
    const employee = await createEmployee(req.body);

    res.status(201).json({
        message: "Employee created successfully!",
        data: employee
    });
};

export const getAllEmployeesController = async (
    req: Request,
    res: Response
) => {
    const employees = await getAllEmployees();

    res.status(200).json({
        message: "Employees retrieved successfully!",
        data: employees
    });
};

export const getEmployeeByIdController = async (
    req: Request,
    res: Response
) => {
    const id = Number(req.params.id);

    const employee = await getEmployeeById(id);

    if (!employee) {
        throw new AppError("Employee not found", 404);
    }

    res.status(200).json({
        message: "Employee retrieved successfully!",
        data: employee
    });
};

export const updateEmployeeController = async (
    req: Request,
    res: Response
) => {
    const id = Number(req.params.id);

    const employee = await updateEmployee(id, req.body);

    if (!employee) {
        throw new AppError("Employee not found", 404);
    }

    res.status(200).json({
        message: "Employee updated successfully!",
        data: employee
    });
};

export const deleteEmployeeController = async (
    req: Request,
    res: Response
) => {
    const id = Number(req.params.id);

    const employee = await deleteEmployee(id);

    if (!employee) {
        throw new AppError("Employee not found", 404);
    }

    res.status(200).json({
        message: "Employee deleted successfully!",
        data: employee
    });
};

export const updateOwnProfileController = async (
    req: Request,
    res: Response
) => {
    const employeeId = req.user?.employeeId;

    if (!employeeId) {
        throw new AppError("Employee account required.", 403);
    }

    const { phone, address, profile_picture } = req.body;

    const employee = await updateOwnProfile(employeeId, {
        phone: phone ?? null,
        address: address ?? null,
        profile_picture: profile_picture ?? null
    });

    if (!employee) {
        throw new AppError("Employee not found.", 404);
    }

    res.status(200).json({
        message: "Profile updated successfully!",
        data: employee
    });
};

export const getEmployeeStatisticsController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const totalEmployees = await getTotalEmployeeCount();
    const employeesBySection = await getEmployeeCountBySection();

    res.status(200).json({
        message: "Employee statistics retrieved successfully!",
        data: {
            totalEmployees,
            employeesBySection
        }
    });
};

export const getEmployeesWithoutAccountsController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const employees = await getEmployeesWithoutAccounts();

    res.status(200).json({
        message: "Employees without accounts retrieved successfully.",
        data: employees
    });
};