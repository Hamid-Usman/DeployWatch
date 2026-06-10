import axios from "axios";
import { useQuery } from "@tanstack/react-query";

export interface Deployment {
    id: string;
    version: string;
    status: string;
    deployedBy: string;
    timestamp: string;
}

const getDeployments = async (projectId: string): Promise<Deployment[]> => {
    const token = localStorage.getItem("accessToken");
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/deployments/${projectId}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    console.log('deployments response', response.data.data);
    return response.data.data;
};

export const useGetDeployments = (projectId: string) => {
    return useQuery({
        queryKey: ['deployments', projectId],
        queryFn: () => getDeployments(projectId),
        enabled: !!projectId,
        refetchOnWindowFocus: false,
        refetchInterval: 30000,
    });
};
