const WebSocket = require("ws");

const server = new WebSocket.Server({
    port: 8080
});

console.log("Relay server started on port 8080");

server.on("connection", (socket) => {
    console.log("A client connected");
    socket.send("welcome laptop");

    socket.on("message",(message)=>{
        console.log("Recieved:",message.toString());
    })
});