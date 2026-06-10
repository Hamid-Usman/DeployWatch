import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export interface Metric {
    id: string;
    type: 'latency' | 'health' | 'cpu' | 'ram';
    value: number;
    projectId: string;
    timestamp: string;
}

export interface MetricsResponse {
    data: Metric[];
    total: number;
    page: number;
    limit: number;
}

const getMetrics = async (id: string, page: number = 1, limit: number = 50): Promise<MetricsResponse> => {
    const token = localStorage.getItem("accessToken");
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/metrics/${id}`, {
        params: { page, limit },
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    console.log('metrics response', response.data);
    return response.data.data;
};

export const useGetMetrics = (id: string, page: number = 1, limit: number = 50) => {
    return useQuery({
        queryKey: ['metrics', id, page, limit],
        queryFn: () => getMetrics(id, page, limit),
        enabled: !!id,
        refetchOnWindowFocus: false,
        refetchInterval: 30000,
    });
};
