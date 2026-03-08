import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL;
console.log(API_URL);

const api = axios.create({
    baseURL: "http://localhost:4000"
})

export default api;