import axios from "../api/axiosConfig";

const API_URL = "/Auth";

const login = (data) => {
    return axios.post(`${API_URL}/login`, data);
};

const register = (data) => {
    return axios.post(`${API_URL}/register`, data);
};

export default {
    login,
    register
};