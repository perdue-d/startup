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
      try {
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
            ...previous
          ].slice(0, 10));
        }
      } catch (error) {
        console.error(error);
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
    <section
      className="live-activity"
      style={{
        margin: '20px auto',
        padding: '15px',
        border: '2px solid black',
        backgroundColor: '#f5f5f5',
        color: 'black',
        width: '90%',
        maxWidth: '700px',
        textAlign: 'center'
      }}
    >
      <h2>Live Player Activity</h2>

      <p style={{
        color: connected ? 'green' : 'red'
      }}>
        {connected ? 'Connected' : 'Disconnected'}
      </p>

      {messages.length === 0 && (
        <p>Waiting for player activity...</p>
      )}

      {messages.map((message, index) => (
        <div
          key={index}
          style={{
            padding: '10px',
            margin: '5px 0',
            backgroundColor: 'white',
            borderLeft: '4px solid red',
            color: 'black',
            textAlign: 'left'
          }}
        >
          {message}
        </div>
      ))}
    </section>
  );
}