import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export const login = async (email: string, password: string) => {
    const response = await axios.post(`${API_URL}/auth/login`, {
        email: email,
        password: password,
    });
    localStorage.setItem('accessToken', response.data.data.tokens.accessToken)
    console.log(response.data.data.tokens.accessToken);
    return response.data.data.data;
}