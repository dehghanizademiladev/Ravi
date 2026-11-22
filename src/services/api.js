import axios from "axios";

const api = axios.create({
    baseURL:"https://shopino.pachim.run/v1",
    withCredentials:true,
    timeout:5000
})

export default api