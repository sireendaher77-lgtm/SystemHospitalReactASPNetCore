import axios from "../api/axiosConfig";

const API_URL = "/Appointments";

export const getAppointments = async () => {

    return await axios.get(API_URL);
};

export const getAppointmentById = async (id) => {

    return await axios.get(`${API_URL}/${id}`);
};

export const createAppointment = async (appointment) => {

    return await axios.post(  API_URL,appointment);       
  
};

export const updateAppointment = async (id, appointment) => {
 
    return await axios.put(`${API_URL}/${id}`, appointment  );

};

export const deleteAppointment = async (id) => {

    return await axios.delete(`${API_URL}/${id}`  );
};