import axios from "../api/axiosConfig";

const API_URL = "/Bills";

export const getBills = () => {
    return axios.get(API_URL);
};

export const getPatientBills = async (patientId) => {
    const res = await axios.get(API_URL);

    return {  data: res.data.filter( (b) => b.patientId === patientId)
   
    };
};
export const createBill = (bill) => {
    return axios.post(API_URL, bill);
};
export const updateBill = (id, bill) => {
    return axios.put(`${API_URL}/${id}`, bill)
};

export const deleteBill = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};