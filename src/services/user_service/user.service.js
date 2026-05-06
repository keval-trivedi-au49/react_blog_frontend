import axiosInstance from "../axios_service/axios.service";

export const userDetails = async () => {
    return await axiosInstance.get('/auth/userDetails')
}