import axios from "axios";

const api=axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use(
    (config)=>{
        const user=JSON.parse(
            localStorage.getItem("kisanmitra-user")
        );
        if(user?.token){
            config.headers.Authorization=`Bearer ${user.token}`;
        }
        return config;
    },
    (error)=>{
        return Promise.reject.reject(error);
    }
);

export default api;