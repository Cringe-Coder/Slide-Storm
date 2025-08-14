import { apiRequest } from "../utils/apiRequestHelper";

export async function joinLobby({ code }: { code: string }) {
    apiRequest({
        route: '/api/lobbies/join',
        method: 'POST',
        body: code
    })
}