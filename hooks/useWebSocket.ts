
import { useEffect, useRef } from 'react';

type WebSocketMessage = {
    type: string;
    data?: any;
    reload?: boolean;
};

export function useWebSocket(onMessage: (msg: WebSocketMessage) => void) {
    const wsRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        // Connect to Backend WebSocket
        // Using port 3003 directly as per backend config, or could use an env var
        const wsUrl = 'ws://localhost:3003/ws';

        const connect = () => {
            console.log("Connecting to WebSocket:", wsUrl);
            const ws = new WebSocket(wsUrl);
            wsRef.current = ws;

            ws.onopen = () => {
                console.log('WebSocket Connected');
            };

            ws.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    onMessage(data);
                } catch (err) {
                    console.error('WebSocket parse error:', err);
                }
            };

            ws.onclose = () => {
                console.log('WebSocket Disconnected. Reconnecting in 3s...');
                setTimeout(connect, 3000);
            };

            ws.onerror = (err) => {
                console.error("WebSocket Error:", err);
                ws.close();
            };
        };

        connect();

        return () => {
            if (wsRef.current) {
                wsRef.current.close();
            }
        };
    }, [onMessage]); // Be careful with dependency array here, onMessage should be stable
}
