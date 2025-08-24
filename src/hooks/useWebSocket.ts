import { useState, useEffect } from 'react';

const useWebSocket = (url: string) => {
  const [message, setMessage] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  useEffect(() => {
    const socket = new WebSocket(url);

    socket.onopen = () => setIsConnected(true);
    socket.onmessage = (event) => setMessage(event.data);
    socket.onclose = () => setIsConnected(false);

    return () => {
      socket.close();
    };
  }, [url]);

  return { message, isConnected };
};

export default useWebSocket;