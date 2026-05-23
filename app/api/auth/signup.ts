import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export const signup = async (name: string, email: string, password: string) => {
    const response = await axios.post(`${API_URL}/auth/register`, {
        firstName: name.split(" ")[0],
        lastName: name.split(" ")[1],
        email: email,
        password: password,
    });
    return response.data;
}