import { useQuery } from "@tanstack/react-query"
import axios from "axios"

const getProjects = async () => {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/projects`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`
        }
    })
    return response.data.data
}

export const useGetProjects = () => {
    return useQuery({
        queryKey: ['projects'],
        queryFn: getProjects,
    })
}