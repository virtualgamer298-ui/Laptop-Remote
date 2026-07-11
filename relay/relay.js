const WebSocket = require("ws");
const PORT = process.env.PORT || 8080;
let laptopSocket = null;
let phoneSocket = null;
let lockTimer = null;
const config = require("../utils/config");
const logger = require("../utils/logger");

const STATES = {

    CONNECTING: "CONNECTING",

    CONNECTED: "CONNECTED",

    WAITING: "WAITING",

    DISCONNECTED: "DISCONNECTED",

    LOCK_SUCCESS: "LOCK_SUCCESS",

    LAPTOP_OFFLINE: "LAPTOP_OFFLINE",

    TIMEOUT: "TIMEOUT",

    EXEC_FAILED: "EXEC_FAILED"

};


const server = new WebSocket.Server({
    port: PORT
});

console.log("Relay started on port:", PORT);

server.on("connection", (socket) => {

    console.log("New client connected");

    socket.on("message", (message) => {

        let data;

        // Prevent server crash if invalid JSON is received
        try {
            data = JSON.parse(message.toString());
        }
        catch (err) {
            console.log("Invalid JSON received");
            return;
        }

        console.log("Received:", data);

        //---------------------------------------------------
        // LAPTOP REGISTRATION
        //---------------------------------------------------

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

            return;
        }

        //---------------------------------------------------
        // PHONE REGISTRATION
        //---------------------------------------------------

        if (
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
            );

            return;
        }

        //---------------------------------------------------
        // LOCK REQUEST FROM PHONE
        //---------------------------------------------------

        if (data.type === "LOCK") {

            if (!laptopSocket) {

                console.log("Laptop is offline");

                if (phoneSocket) {

                    phoneSocket.send(
                        JSON.stringify({
                            type: "RESULT",
                            command: "LOCK",
                            success: false,
                            reason: "LAPTOP_OFFLINE"
                        })
                    );

                }

                return;
            }

            // Remove any previous timeout
            clearTimeout(lockTimer);

            lockTimer = setTimeout(() => {

                console.log("Laptop did not respond");

                if (phoneSocket) {

                    phoneSocket.send(
                        JSON.stringify({
                            type: "RESULT",
                            command: "LOCK",
                            success: false,
                            reason: "TIMEOUT"
                        })
                    );

                }

                lockTimer = null;

            }, 5000);

            laptopSocket.send(
                JSON.stringify({
                    type: "LOCK"
                })
            );

            console.log("LOCK forwarded");

            return;
        }

        //---------------------------------------------------
        // RESULT FROM LAPTOP
        //---------------------------------------------------

        if (data.type === "RESULT") {

            clearTimeout(lockTimer);
            lockTimer = null;

            if (phoneSocket) {

                phoneSocket.send(
                    JSON.stringify(data)
                );

            }

            console.log(
                data.success
                    ? "Windows locked successfully"
                    : "Windows lock failed"
            );

            return;
        }

    });

    //-------------------------------------------------------
    // CLIENT DISCONNECTED
    //-------------------------------------------------------

    socket.on("close", () => {

        console.log("Client disconnected");

        if (socket === laptopSocket) {

            laptopSocket = null;

            console.log("Laptop disconnected");

            if (phoneSocket) {

                phoneSocket.send(
                    JSON.stringify({
                        type: "STATUS",
                        laptop: "OFFLINE"
                    })
                );

            }

        }

        if (socket === phoneSocket) {

            phoneSocket = null;

            console.log("Phone disconnected");

        }

    });

    //-------------------------------------------------------
    // SOCKET ERROR
    //-------------------------------------------------------

    socket.on("error", (err) => {

        console.log("Socket Error:", err.message);

    });

});