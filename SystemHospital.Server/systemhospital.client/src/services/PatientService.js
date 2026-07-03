import axios from "../api/axiosConfig";

const API_URL = "/Patients";

export const getPatients = async () => {

    return await axios.get(API_URL);
};

export const getPatientById = async (id) => {

    return await axios.get(`${API_URL}/${id}`);
};

export const createPatient = async (patient) => {

    return await axios.post(API_URL, patient);
};

export const updatePatient = async (id, patient) => {

    return await axios.put(  `${API_URL}/${id}`, patient);
   
};

export const deletePatient = async (id) => {

    return await axios.delete(`${API_URL}/${id}`);
    
};