import axios from "axios";

export const getMetrics = async (id: string) => {
    const response = await axios.get(`http://localhost:3000/api/metrics/${id}`, {
        headers: {
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJiNGFmN2ZlNy1hMTkwLTQ4YmYtOWY5Yi04ODRhMmUxM2U3OTMiLCJlbWFpbCI6ImpvaG4uZG9lQGV4YW1wbGUuY29tIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3Nzg2NzI2MTYsImV4cCI6MTc3ODY3NTYxNn0.YaW6I1rnYAk3NriG6N_MIiLqC7KLg6qrSt9oFBA_uoI`
        }
    })
    console.log(response.data.data)
    return response.data.data
}