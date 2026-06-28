const WebSocket = require("ws");

let laptopSocket;
let phoneSocket;

const server = new WebSocket.Server({
    port: 8080
});

console.log("Relay started");

server.on("connection", (socket) => {

    console.log("Client connected");

    socket.on("message", (message) => {

        message = message.toString();
        const data = JSON.parse(message);

        console.log("Received:", data);

        if (
            data.type === "REGISTER" &&
            data.role === "LAPTOP"
        ) {

            laptopSocket = socket;
            console.log("Laptop registered");

        }

        else if (
            data.type === "REGISTER" &&
            data.role === "PHONE"
        ) {

            phoneSocket = socket;
            console.log("Phone registered");

        }

        else if (
            data.type === "LOCK"
        ) {
            if (laptopSocket) {
                laptopSocket.send(
                    JSON.stringify({
                        type: "LOCK"
                    })
                );

                console.log("LOCK forwarded");
            }
        }
        else if (
            data.type === "LOCK_SUCCESS"
        ) {
            if (phoneSocket) {
                phoneSocket.send(
                    JSON.stringify({
                        type: "LOCK_SUCCESS"
                    })
                )
            }
            console.log("WINDOWS LOCKED SUCCESS")
        }

    });

});