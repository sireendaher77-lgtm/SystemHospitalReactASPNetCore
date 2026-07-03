import axios from "../api/axiosConfig";

const API_URL = "/Departments";

export const getDepartments = async () => {

    return await axios.get(API_URL);
};

export const getDepartmentById = async (id) => {

    return await axios.get(`${API_URL}/${id}`);
};

export const createDepartment = async ( department) => {

    return await axios.post(API_URL, department);
 
};

export const updateDepartment = async (id, department) => {
   
    return await axios.put(`${API_URL}/${id}`, department);
           
};

export const deleteDepartment = async (id) => {

    return await axios.delete(`${API_URL}/${id}`);  
  
};