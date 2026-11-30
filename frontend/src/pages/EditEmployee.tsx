
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Employee, CreateEmployeeInput, UpdateEmployeeInput } from "../types/employee";
import {
    getEmployeeById,
    updateEmployee
} from "../services/employeeService";
import type { Section } from "../types/section";
import { getAllSections } from "../services/sectionService";
import EmployeeForm from "../components/EmployeeForm";
import "./EditEmployee.css";

function EditEmployee() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [formData, setFormData] = useState<Employee | null>(null);
    const [loading, setLoading] = useState(true);
    const [sections, setSections] = useState<Section[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [employeeData, sectionData] = await Promise.all([
                    getEmployeeById(Number(id)),
                    getAllSections()
                ]);

                setFormData(employeeData);
                setSections(sectionData);
            } catch (error) {
                alert("Failed to load employee details.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const handleSubmit = async (formValues: CreateEmployeeInput) => {
        if (!id) return;

        const employeeData: UpdateEmployeeInput = {
            first_name: formValues.first_name,
            last_name: formValues.last_name,
            email: formValues.email,
            date_joined: formValues.date_joined.slice(0, 10),
            section_id: formValues.section_id ?? null,
            position: formValues.position?.trim() || null,
            employee_type: formValues.employee_type?.trim() || null
        };

        try {
            await updateEmployee(Number(id), employeeData);

            alert("Employee updated successfully!");
            navigate(`/employees/${id}`);
        } catch (error) {
            alert("Failed to update employee.");
        }
    };

    if (loading) {
        return <p>Loading employee...</p>;
    }

    if (!formData) {
        return <p>Employee not found.</p>;
    }

    const initialValues: CreateEmployeeInput = {
        employee_code: formData.employee_code,
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        date_joined: formData.date_joined.slice(0, 10),
        section_id: formData.section_id,
        position: formData.position,
        employee_type: formData.employee_type
    };

    return (
        <div>
            <div className="edit-employee-header">
                <h1>Edit Employee</h1>
            </div>

            <EmployeeForm
                initialValues={initialValues}
                sections={sections}
                onSubmit={handleSubmit}
                submitLabel="Update Employee"
                readOnlyEmployeeCode={true}
                cancelUrl={`/employees/${id}`}
            />
        </div>
    );
}

export default EditEmployee;
