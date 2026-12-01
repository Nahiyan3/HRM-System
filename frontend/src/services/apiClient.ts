const API_URL = import.meta.env.VITE_API_URL;

const apiClient = {
    async request<T>(
        path: string,
        options: RequestInit = {},
        handle401: boolean = true
    ): Promise<T> {
        const token = localStorage.getItem("token");

        const headers = new Headers(options.headers);

        headers.set("Content-Type", "application/json");

        if (token) {
            headers.set("Authorization", `Bearer ${token}`);
        }

        const response = await fetch(`${API_URL}${path}`, {
            ...options,
            headers
        });

        const result = await response.json();

        if (response.status === 401 && handle401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            window.location.href = "/login";

            throw new Error("Authentication required.");
        }

        if (!response.ok) {
            throw new Error(
                result.message || "Something went wrong."
            );
        }

        return result;
    }
};

export default apiClient;