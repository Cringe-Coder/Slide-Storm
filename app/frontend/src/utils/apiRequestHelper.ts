// TODO: add this to env variable
const BACKEND_URL = 'http://localhost:3000'

export async function apiRequest({
    route,
    method,
    body,
    errorMessage
}: {
    route: string,
    method: string,
    body: unknown,
    errorMessage?: string
}) {
    const response = await fetch(`${BACKEND_URL}${route}`, {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ body })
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