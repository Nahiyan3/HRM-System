import { body } from "express-validator";

export const createEmployeeValidation = [
    body("employee_code")
        .trim()
        .notEmpty()
        .withMessage("Employee code is required"),

    body("first_name")
        .trim()
        .notEmpty()
        .withMessage("First name is required"),

    body("last_name")
        .trim()
        .notEmpty()
        .withMessage("Last name is required"),

    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Invalid email address"),

    body("date_joined")
        .notEmpty()
        .withMessage("Joining date is required")
        .isISO8601({ strict: true })
        .withMessage("Invalid joining date"),


    body("date_of_birth")
        .optional({ values: "null" })
        .isISO8601({ strict: true })
        .withMessage("Invalid date of birth"),

    body("gender")
        .optional({ values: "null" })
        .isIn(["Male", "Female", "Other"])
        .withMessage("Gender must be Male, Female, or Other"),

    body("phone")
        .optional({ values: "null" })
        .isMobilePhone("any")
        .withMessage("Invalid phone number"),

    body("section_id")
        .optional({ values: "null" })
        .isInt({ min: 1 })
        .withMessage("Section ID must be a positive integer")
];


export const updateEmployeeValidation = [
    body("first_name")
        .optional()
        .isString()
        .withMessage("First name must be a string")
        .trim()
        .notEmpty()
        .withMessage("First name cannot be empty"),

    body("last_name")
        .optional()
        .isString()
        .withMessage("Last name must be a string")
        .trim()
        .notEmpty()
        .withMessage("Last name cannot be empty"),

    body("email")
        .optional()
        .isString()
        .withMessage("Email must be a string")
        .trim()
        .isEmail()
        .withMessage("Invalid email address"),

    body("date_joined")
        .optional()
        .isISO8601({ strict: true })
        .withMessage("Invalid joining date"),

    body("date_of_birth")
        .optional({ values: "null" })
        .isISO8601({ strict: true })
        .withMessage("Invalid date of birth"),

    body("gender")
        .optional({ values: "null" })
        .isIn(["Male", "Female", "Other"])
        .withMessage("Gender must be Male, Female, or Other"),

    body("phone")
        .optional({ values: "null" })
        .isMobilePhone("any")
        .withMessage("Invalid phone number"),

    body("section_id")
        .optional({ values: "null" })
        .isInt({ min: 1 })
        .withMessage("Section ID must be a positive integer"),

    body("position")
        .optional({ values: "null" })
        .isString()
        .withMessage("Position must be a string")
        .trim()
        .notEmpty()
        .withMessage("Position cannot be empty"),

    body("employee_type")
        .optional({ values: "null" })
        .isString()
        .withMessage("Employee type must be a string")
        .trim()
        .notEmpty()
        .withMessage("Employee type cannot be empty"),

    body("address")
        .optional({ values: "null" })
        .isString()
        .withMessage("Address must be a string"),

    body("profile_picture")
        .optional({ values: "null" })
        .isString()
        .withMessage("Profile picture must be a string")
];
