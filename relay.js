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

            if (phoneSocket) {
                phoneSocket.send(
                    JSON.stringify({
                        type: "STATUS",
                        laptop: "ONLINE"
                    })
                );
            }

        }

        else if (
            data.type === "REGISTER" &&
            data.role === "PHONE"
        ) {

            phoneSocket = socket;
            console.log("Phone registered");

            phoneSocket.send(
                JSON.stringify({
                    type: "STATUS",

                    laptop: laptopSocket
                        ? "ONLINE"
                        : "OFFLINE"
                })
            )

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
            data.type === "RESULT"
        ) {
            if (phoneSocket) {
                phoneSocket.send(
                    (JSON.stringify(data)
                    )
                )
            }
            console.log(
                data.success
                    ? "WINDOWS LOCKED SUCCESS"
                    : "WINDOWS LOCK FAILED"
            )
        }

    });

    socket.on("close", () => {
        if (socket === laptopSocket) {

            laptopSocket = undefined;

            console.log("Laptop disconnected");

            if (phoneSocket) {

                phoneSocket.send(
                    JSON.stringify({

                        type: "STATUS",

                        laptop: "OFFLINE"

                    })

                );

            }

            if (socket === phoneSocket) {
                phoneSocket = undefined;
                console.log("Phone disconnected");
            }

        }
    })

});

