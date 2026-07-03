import axios from "axios";
import TokenService from "../auth/TokenService";

const axiosInstance = axios.create({
    baseURL: "/api"
});

axiosInstance.interceptors.request.use((config) => {

    const token = TokenService.getToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default axiosInstance;