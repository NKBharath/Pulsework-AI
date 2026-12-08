import axios from "axios"

const API = axios.create({
    baseURL:"http://localhost:5001" ||
    "https://pulsework-ai-1chm.vercel.app"
})

export default API;