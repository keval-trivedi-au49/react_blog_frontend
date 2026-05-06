import axiosInstance from "../axios_service/axios.service";

export const getAllBlogs = async () => {
    return await axiosInstance.get('/auth/blogs')
}

export const addBlog = async (blogData) => {
    const response = await axiosInstance.post('auth/add/blog',blogData)
    return response;
};