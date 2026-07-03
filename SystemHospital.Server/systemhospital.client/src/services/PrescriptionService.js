import axios from "../api/axiosConfig";

const API_URL = "/Prescriptions";

export const getPrescriptions = () => {
    return axios.get(API_URL);
};

export const createPrescription = (data) => {
    return axios.post(API_URL, data);
};

export const deletePrescription = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};