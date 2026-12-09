import React, { useEffect, useState } from 'react';

export function GameNotifier() {
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const protocol =
      window.location.protocol === 'https:' ? 'wss:' : 'ws:';

    const socket = new WebSocket(
      `${protocol}//${window.location.host}/ws`
    );

    socket.onopen = () => {
      setConnected(true);
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      let message = '';

      if (data.type === 'gameStarted') {
        message = `${data.username} started a game!`;
      }

      if (data.type === 'gameFinished') {
        message = `${data.username} finished with a score of ${data.score}!`;
      }

      if (message) {
        setMessages((previous) => [
          message,
          ...previous,
        ].slice(0, 10));
      }
    };

    socket.onclose = () => {
      setConnected(false);
    };

    socket.onerror = () => {
      setConnected(false);
    };

    return () => socket.close();
  }, []);

  return (
    <section className="live-activity">
      <h2>Live Player Activity</h2>

      <p>
        {connected ? 'Connected' : 'Disconnected'}
      </p>

      {messages.length === 0 && (
        <p>Waiting for player activity...</p>
      )}

      {messages.map((message, index) => (
        <div className="activity-message" key={index}>
          {message}
        </div>
      ))}
    </section>
  );
}