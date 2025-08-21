import { apiRequest } from "../utils/apiRequestHelper";

export async function joinLobby({ code }: { code: string }) {
    return await apiRequest({
        route: '/api/lobbies/join',
        method: 'POST',
        body: code
    })
}