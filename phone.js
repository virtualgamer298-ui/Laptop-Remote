const WebSocket = require("ws");

const socket = new WebSocket(
    "ws://localhost:8080"
);

socket.on("open", () => {

    console.log(
        "Connected to relay"
    );

    socket.send(
        JSON.stringify({
            type: "REGISTER",
            role: "PHONE"
        })
    );

    setTimeout(() => {

        socket.send(
            JSON.stringify({
                type: "LOCK"
            })
        );

        console.log(
            "LOCK sent"
        );

    }, 5000);

});