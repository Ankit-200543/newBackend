import api from "./api.service";


export const getAllTasks = async () => {
  const response = await api.get('/task/tasks');
  return response.data;
}

