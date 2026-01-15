
const BACKEND_URL = 'http://localhost:3003';

interface ApiResponse<T> {
    success: boolean;
    data: T;
    count?: number;
    error?: string;
}

export async function fetchFromBackend<T>(endpoint: string, options?: RequestInit): Promise<T> {
    try {
        const res = await fetch(`${BACKEND_URL}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options?.headers,
            },
            cache: 'no-store' // Ensure fresh data
        });

        if (!res.ok) {
            throw new Error(`Backend API error: ${res.status} ${res.statusText}`);
        }

        const json: ApiResponse<T> = await res.json();

        if (!json.success) {
            throw new Error(json.error || 'Unknown backend error');
        }

        return json.data;
    } catch (error) {
        console.error(`Fetch failed for ${endpoint}:`, error);
        throw error;
    }
}
