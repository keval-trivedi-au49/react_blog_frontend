import axiosInstance from "../axios_service/axios.service";

export const login = async (loginData) => {
    return (await axiosInstance.post('/unAuth/login', loginData)).data
};