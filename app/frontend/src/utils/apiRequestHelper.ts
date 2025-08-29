// TODO: add this to env variable
const BACKEND_URL = 'http://localhost:8000'

export async function apiRequest({
    route,
    method,
    body,
    errorMessage
}: {
    route: string,
    method: string,
    body?: unknown,
    errorMessage?: string
}) {
    const response = await fetch(`${BACKEND_URL}${route}`, {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        },
        body: (body ? JSON.stringify({ body }) : undefined)
    })

    if (!response.ok) {
        if (errorMessage) {
            throw new Error(`${errorMessage} ${response.statusText}`);
        } else {
            throw new Error(response.statusText);
        }
    }

    return response.json();
}