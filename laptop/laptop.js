const WebSocket = require("ws");
const { exec } = require("child_process");
const config = require("../utils/config");
const logger = require("../utils/logger");

let socket = null;

function connect() {

    console.log("Connecting to relay...");

    socket = new WebSocket(config.RELAY_URL);

    //--------------------------------------------------
    // CONNECTED
    //--------------------------------------------------

    socket.on("open", () => {

        console.log("Connected to relay");

        socket.send(
            JSON.stringify({
                type: "REGISTER",
                role: "LAPTOP"
            })
        );

    });

    //--------------------------------------------------
    // MESSAGE RECEIVED
    //--------------------------------------------------

    socket.on("message", (message) => {

        let data;

        try {

            data = JSON.parse(message.toString());

        }
        catch (err) {

            console.log("Invalid JSON received");

            return;

        }

        console.log("Received:", data);

        if (data.type !== "LOCK") {

            return;

        }

        console.log("Lock request received");

        exec(
            "rundll32.exe user32.dll,LockWorkStation",
            (error) => {

                if (
                    socket.readyState !== WebSocket.OPEN
                ) {
                    console.log("Relay disconnected before sending result");
                    return;
                }

                socket.send(
                    JSON.stringify({

                        type: "RESULT",

                        command: "LOCK",

                        success: !error,

                        reason: error
                            ? "EXEC_FAILED"
                            : null

                    })
                );

            }
        );

    });

    //--------------------------------------------------
    // CONNECTION CLOSED
    //--------------------------------------------------

    socket.on("close", () => {

        console.log("Disconnected from relay");

        setTimeout(() => {

            console.log("Retrying connection...");

            connect();

        }, config.RECONNECT_DELAY);

    });

    //--------------------------------------------------
    // ERROR
    //--------------------------------------------------

    socket.on("error", (err) => {

        console.log("Socket Error:", err.message);

    });

}

connect();