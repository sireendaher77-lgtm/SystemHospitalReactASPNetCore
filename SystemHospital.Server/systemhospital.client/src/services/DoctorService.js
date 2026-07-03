import axios from "../api/axiosConfig";

const API_URL = "/Doctors";

export const getDoctors = async () => {

    return await axios.get(API_URL);
};

export const getDoctorById = async (id) => {

    return await axios.get(`${API_URL}/${id}`);
};

export const createDoctor = async (doctor) => {

    return await axios.post(API_URL, doctor);
};

export const updateDoctor = async (id, doctor) => {

    return await axios.put(`${API_URL}/${id}`, doctor);
       
};

export const deleteDoctor = async (id) => {

    return await axios.delete(`${API_URL}/${id}`);
       
};