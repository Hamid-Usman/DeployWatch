import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

async function getDeployments(projectId: string) {
    const token = localStorage.getItem("access_token")
    const response = await axios.get(`${API_URL}/deployments/${projectId}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
}

export default getDeployments;