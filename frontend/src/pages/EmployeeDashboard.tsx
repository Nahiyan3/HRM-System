
import useCurrentEmployee from "../hooks/useCurrentEmployee";

import "./EmployeeDashboard.css";

const EmployeeDashboard = () => {
    const { employee, loading, error } = useCurrentEmployee();

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!employee) {
        return <p>Employee information not found.</p>;
    }

    return (
        <div className="employee-dashboard">
            <div className="dashboard-welcome">
                <h1>Employee Dashboard</h1>
                <p>
                    Welcome back, {employee.first_name} {employee.last_name}!
                    Here's your employee overview.
                </p>
            </div>

            <div className="employee-info-grid">
                <div className="employee-info-card">
                    <h3>Employee ID</h3>
                    <p>{employee.employee_code}</p>
                </div>

                <div className="employee-info-card">
                    <h3>Full Name</h3>
                    <p>{employee.first_name} {employee.last_name}</p>
                </div>

                <div className="employee-info-card">
                    <h3>Section</h3>
                    <p>{employee.section_name || "Not assigned"}</p>
                </div>

                <div className="employee-info-card">
                    <h3>Position</h3>
                    <p>{employee.position || "Not assigned"}</p>
                </div>
            </div>
        </div>
    );
};

export default EmployeeDashboard;
