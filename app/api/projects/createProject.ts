import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

interface CreateProjectVariables {
    name: string;
    description: string;
    alertThreshold: number;
    alertEmail: string;
}

const createProject = async ({ name, description, alertThreshold, alertEmail }: CreateProjectVariables) => {
    const token = localStorage.getItem("accessToken")
    const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/projects`, {
        name,
        description,
        alertThreshold,
        alertEmail
    }, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    return response.data
}

export const useCreateProject = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createProject,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects'] });
        }
    })
}