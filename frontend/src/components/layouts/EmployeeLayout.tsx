
import SidebarLayout from "./SidebarLayout";

const EmployeeLayout = () => {

    const links = [
        { path: "/employee-dashboard", label: "Dashboard" },
        { path: "/my-profile", label: "My Profile" },
        { path: "/edit-my-profile", label: "Edit My Profile" },
        { path: "/change-password", label: "Change Password" }
    ];

    return (
        <SidebarLayout
            title="EMPLOYEE MENU"
            links={links}
        />
    );
};

export default EmployeeLayout;
