import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const deleteProject = async (id: string) => {
    const token = localStorage.getItem("accessToken")
    const response = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/projects/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    return response.data
}

export const useDeleteProject = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteProject,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects'] });
        }
    })
}
