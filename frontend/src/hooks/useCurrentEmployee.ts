
import { useEffect, useState } from "react";

import { useAuth } from "../context/AuthContext";
import { getEmployeeById } from "../services/employeeService";

import type { Employee } from "../types/employee";

const useCurrentEmployee = () => {
    const { user } = useAuth();

    const [employee, setEmployee] = useState<Employee | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchEmployee = async () => {
            if (!user?.employee_id) {
                setError("Employee information not found.");
                setLoading(false);
                return;
            }

            try {
                const result = await getEmployeeById(user.employee_id);
                setEmployee(result);
            } catch {
                setError("Failed to load employee information.");
            } finally {
                setLoading(false);
            }
        };

        fetchEmployee();
    }, [user?.employee_id]);

    return {
        employee,
        loading,
        error
    };
};

export default useCurrentEmployee;
