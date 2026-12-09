const { WebSocketServer, WebSocket } = require('ws');

function peerProxy(server) {
  const wss = new WebSocketServer({
    server,
    path: '/ws',
    maxPayload: 4096,
  });

  function broadcast(data) {
    const message = JSON.stringify(data);

    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    }
  }

  wss.on('connection', (socket) => {
    socket.send(JSON.stringify({
      type: 'connected',
    }));
  });

  return broadcast;
}

module.exports = { peerProxy };