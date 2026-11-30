
import SidebarLayout from "./SidebarLayout";

const AdminLayout = () => {

    const links = [
        { path: "/dashboard", label: "Dashboard" },
        { path: "/employees", label: "Employee Management" },
        { path: "/sections", label: "Section Management" },
        { path: "/users", label: "User Management" }
    ];

    return (
        <SidebarLayout
            title="ADMIN MENU"
            links={links}
        />
    );
};

export default AdminLayout;
