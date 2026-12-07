import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "https://fastwine-us.backendless.app/api",
});
