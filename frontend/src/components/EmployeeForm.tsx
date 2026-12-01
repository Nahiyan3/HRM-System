
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link } from "react-router-dom";
import type { CreateEmployeeInput } from "../types/employee";
import type { Section } from "../types/section";

interface EmployeeFormProps {
    initialValues: CreateEmployeeInput;
    sections: Section[];
    onSubmit: (formData: CreateEmployeeInput) => Promise<void>;
    submitLabel: string;
    readOnlyEmployeeCode?: boolean;
    cancelUrl?: string;
}

const EmployeeForm = ({
    initialValues,
    sections,
    onSubmit,
    submitLabel,
    readOnlyEmployeeCode = false,
    cancelUrl
}: EmployeeFormProps) => {

    const [formData, setFormData] = useState<CreateEmployeeInput>(initialValues);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        await onSubmit(formData);
    };

    return (
        <div className="add-employee-page">
            <div className="add-employee-card">

                <form onSubmit={handleSubmit} className="add-employee-form">

                    <div className="add-employee-form-group">
                        <label>Employee Code</label>
                        <input
                            type="text"
                            name="employee_code"
                            value={formData.employee_code}
                            onChange={handleChange}
                            readOnly={readOnlyEmployeeCode}
                            required
                        />
                    </div>

                    <div className="add-employee-form-group">
                        <label>First Name</label>
                        <input
                            type="text"
                            name="first_name"
                            value={formData.first_name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="add-employee-form-group">
                        <label>Last Name</label>
                        <input
                            type="text"
                            name="last_name"
                            value={formData.last_name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="add-employee-form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="add-employee-form-group">
                        <label>Section</label>
                        <select
                            name="section_id"
                            value={formData.section_id ?? ""}
                            onChange={(event) =>
                                setFormData((previousData) => ({
                                    ...previousData,
                                    section_id: event.target.value
                                        ? Number(event.target.value)
                                        : null
                                }))
                            }
                        >
                            <option value="">Select a Section</option>

                            {sections.map((section) => (
                                <option key={section.id} value={section.id}>
                                    {section.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="add-employee-form-group">
                        <label>Position</label>
                        <input
                            type="text"
                            name="position"
                            value={formData.position ?? ""}
                            onChange={handleChange}
                            placeholder="Enter employee position"
                        />
                    </div>

                    <div className="add-employee-form-group">
                        <label>Employee Type</label>
                        <input
                            type="text"
                            name="employee_type"
                            value={formData.employee_type ?? ""}
                            onChange={handleChange}
                            placeholder="e.g. Full-time, Part-time, Contract"
                        />
                    </div>

                    <div className="add-employee-form-group">
                        <label>Date Joined</label>
                        <input
                            type="date"
                            name="date_joined"
                            value={formData.date_joined.slice(0, 10)}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="add-employee-actions">
                        <button
                            type="submit"
                            className="add-employee-submit"
                        >
                            {submitLabel}
                        </button>

                        {cancelUrl && (
                            <Link
                                to={cancelUrl}
                                className="edit-employee-cancel"
                            >
                                Cancel
                            </Link>
                        )}
                    </div>

                </form>
            </div>
        </div>
    );
};

export default EmployeeForm;
