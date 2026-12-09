const { WebSocketServer, WebSocket } = require('ws');

function peerProxy(server) {
  const wss = new WebSocketServer({
    server,
    path: '/ws',
    maxPayload: 4096
  });

  wss.on('connection', (socket) => {
    socket.on('error', console.error);

    socket.send(JSON.stringify({
      type: 'connected'
    }));
  });

  function broadcast(data) {
    const message = JSON.stringify(data);

    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    }
  }

  return broadcast;
}

module.exports = { peerProxy };