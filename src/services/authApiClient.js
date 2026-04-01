import axios from "axios";

const authApiClient = axios.create({
    baseURL: "https://flex-zone-8sy1.vercel.app",
    
});

export default authApiClient;