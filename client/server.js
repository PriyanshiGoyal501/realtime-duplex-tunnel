import { WebSocketServer, WebSocket } from "ws";
const wss = new WebSocketServer({ port: 9080 });
//Zombie http server listening on 9080 for websocket connections , once it sees a websocket upgrade request it will handle the handshake and create a websocket connection

//0: connecting
//1: open (only stae where data can be send)
//2: closing
//3: closed

//connection event fire after 101 handshake
wss.on("connection", (socket, request) => {
  const ip = request.socket.remoteAddress;

  socket.on("message", (data) => {
    const message = data.toString();
    console.log(`Message from ${ip}: ${data}`);
    //console.log({data});

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN)
        client.send(`Server Broadcast: ${message}`);
    });
  });

  socket.on("error", (err) => {
    console.log(`Error from ${ip}: ${err}`);
  });

  socket.on("close", () => {
    console.log("Client disconnected");
  });
});

console.log("WebSocket server is running on ws://localhost:9080");
