import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use(
    (config) => {
        const user = JSON.parse(
            localStorage.getItem("kisanmitra-user")
        );

        console.log("AXIOS INTERCEPTOR");
        console.log("URL:", config.url);
        console.log("Has token:", !!user?.token);

        if (user?.token) {
            config.headers.Authorization = `Bearer ${user.token}`;
        }

        console.log(
            "Authorization added:",
            !!config.headers.Authorization
        );

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;