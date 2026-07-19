import { axiosInstance } from "./axiosConfig"
import type { TokenDto, CreateTokenCommand } from "../types/TokenDto"

export const tokenApi = {
    getDevToken: async (username: string): Promise<TokenDto> => {
        const response = await axiosInstance.get<TokenDto>(`/../dev/token`, {
            params: { user: username }
        });
        return response.data;
    }
}