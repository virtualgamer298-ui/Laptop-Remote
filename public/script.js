const status = document.getElementById("status");
const lockBtn = document.getElementById("lockBtn");

let socket = null;

function updateStatus(text) {
    status.innerText = text;
}

const STATES = {

    CONNECTING: "CONNECTING",

    CONNECTED: "CONNECTED",

    WAITING: "WAITING",

    DISCONNECTED: "DISCONNECTED",

    SUCCESS: "SUCCESS",

    FAILED: "FAILED"

};

let appState =
    STATES.CONNECTING;

function setState(newState) {

    appState = newState;

    renderUI();

}

function renderUI() {

}


function handleStatus(data) {
    if (data.type === "STATUS") {

        if (data.laptop === "ONLINE") {

            updateStatus("🟢 Laptop Online");

        }
        else {

            updateStatus("🔴 Laptop Offline");

        }

        return;
    }
}

function handleResult(data) {
    if (data.type === "RESULT") {

        lockBtn.disabled = false;

        if (data.success) {

            updateStatus("✅ Laptop Locked");

        }
        else {

            switch (data.reason) {

                case "LAPTOP_OFFLINE":
                    updateStatus("❌ Laptop Offline");
                    break;

                case "TIMEOUT":
                    updateStatus("⌛ Laptop didn't respond");
                    break;

                case "EXEC_FAILED":
                    updateStatus("❌ Windows lock failed");
                    break;

                default:
                    updateStatus("❌ Unknown Error");

            }

        }

    }
}

function dispatch(data) {
    if (data.type === "STATUS") {
        handleStatus(data);
        return;
    }

    if (data.type === "RESULT") {
        handleResult(data);
        return;
    }

    console.log("unknown message type:",
        data.type
    );
}

function connect() {

    updateStatus("🔄 Connecting...");

    socket = new WebSocket("ws://192.168.100.6:8080");

    //--------------------------------------------------
    // CONNECTED
    //--------------------------------------------------

    socket.onopen = () => {

        console.log("Connected to relay");

        socket.send(
            JSON.stringify({
                type: "REGISTER",
                role: "PHONE"
            })
        );

        lockBtn.disabled = false;

    };

    //--------------------------------------------------
    // MESSAGE
    //--------------------------------------------------

    socket.onmessage = (event) => {

        let data;

        try {

            data = JSON.parse(event.data);

        }
        catch {

            console.log("Invalid JSON");

            return;

        }

        console.log(data);

        dispatch(data);

    };

    //--------------------------------------------------
    // CLOSED
    //--------------------------------------------------

    socket.onclose = () => {

        console.log("Disconnected");

        lockBtn.disabled = true;

        updateStatus("🔴 Disconnected");

        setTimeout(connect, 5000);

    };

    //--------------------------------------------------
    // ERROR
    //--------------------------------------------------

    socket.onerror = (err) => {

        console.log(err);

    };

}

lockBtn.addEventListener("click", () => {

    if (socket.readyState !== WebSocket.OPEN) {

        updateStatus("❌ Not Connected");

        return;

    }

    lockBtn.disabled = true;

    updateStatus("📤 Sending Lock...");

    socket.send(

        JSON.stringify({

            type: "LOCK"

        })

    );

});

connect();