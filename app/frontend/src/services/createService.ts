import { apiRequest } from "../utils/apiRequestHelper"

export async function createLobby({ quizId, hostId }: { quizId: Number, hostId: Number }) {
    return await apiRequest({
        route: '/lobby',
        method: 'POST',
        body: {
            "quiz_id": quizId,
            "host_id": hostId
        }
    })
}