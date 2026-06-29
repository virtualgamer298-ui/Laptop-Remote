const WebSocket = require("ws");
const { exec } = require("child_process");
const socket = new WebSocket("ws://localhost:8080");

socket.on("open", () => {

    console.log("Connected");

    socket.send(
        JSON.stringify({
            type: "REGISTER",
            role: "LAPTOP"
        })
    );
});

socket.on("message", (message) => {

    console.log("Received:", message.toString());

    const data = JSON.parse(
        message.toString()
    );

    if (data.type === "LOCK") {

        console.log("lock request received");

        exec(
            "rundll32.exe user32.dll,LockWorkStation",
            (error) => {
                socket.send(

                    JSON.stringify({

                        type: "RESULT",

                        command: "LOCK",

                        success: !error,

                        reason: error
                            ? "EXEC_FAILED"
                            : null

                    })

                )
            }
        )
    }
}
);