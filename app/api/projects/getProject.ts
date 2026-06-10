import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const getProject = async (id: string) => {
    const token = localStorage.getItem("accessToken")
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/projects/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    console.log(response.data.data)
    return response.data.data
}

export const useGetProject = (id: string) => {
    return useQuery({
        queryKey: ['project', id],
        queryFn: () => getProject(id),
        enabled: !!id,
    })
}