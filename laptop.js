const WebSocket = require("ws");

const socket = new WebSocket("ws://localhost:8080");

socket.on("open", () => {
    console.log("Connected to relay server");
    socket.send("hello from laptop")

    socket.on("message",(message)=>{
        console.log("Server says:",message.toString())
    })
});