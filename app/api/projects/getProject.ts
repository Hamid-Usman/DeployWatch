import axios from "axios";

export const getProject = async (id: string) => {
    const token = localStorage.getItem("accessToken")
    const response = await axios.get(`http://localhost:3000/api/projects/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    console.log(response.data.data)
    return response.data.data
}