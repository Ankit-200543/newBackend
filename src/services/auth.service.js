import api from "./api.service";

export const login=async(userData)=>{
    const response=await api.post('/auth/login',userData);
    return response.data;
}


export const getme=async(userData)=>{
    const response=await api.get('/auth/getme',userData);
    return response.data;
}