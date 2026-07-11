// --------------------------------------------------
// UI Elements
// --------------------------------------------------

const relayStatus = document.getElementById("relayStatus");
const laptopStatus = document.getElementById("laptopStatus");
const actionStatus = document.getElementById("actionStatus");
const lastAction = document.getElementById("lastAction");
const lockButton = document.getElementById("lockButton");
const config = require("../utils/config");

// --------------------------------------------------
// UI Helpers
// --------------------------------------------------

function updateRelayStatus(text) {
    relayStatus.innerText = text;
}

function updateLaptopStatus(text) {
    laptopStatus.innerText = text;
}

function updateActionStatus(text) {
    actionStatus.innerText = text;
}

function updateLastAction(text) {
    lastAction.innerText = text;
}

// --------------------------------------------------
// Application States
// --------------------------------------------------

const STATES = {

    CONNECTING: "CONNECTING",

    CONNECTED: "CONNECTED",

    WAITING: "WAITING",

    LOCK_SUCCESS: "LOCK_SUCCESS",

    LAPTOP_OFFLINE: "LAPTOP_OFFLINE",

    TIMEOUT: "TIMEOUT",

    EXEC_FAILED: "EXEC_FAILED",

    DISCONNECTED: "DISCONNECTED"

};

// --------------------------------------------------
// App State
// --------------------------------------------------

let appState = STATES.CONNECTING;

// --------------------------------------------------
// Change State
// --------------------------------------------------

function setState(newState) {

    appState = newState;

    renderUI();

}

// --------------------------------------------------
// Draw Screen
// --------------------------------------------------

function renderUI() {

    switch (appState) {

        case STATES.CONNECTING:

            updateRelayStatus("🔄 Connecting...");
            updateLaptopStatus("⚪ Unknown");
            updateActionStatus("");
            lockButton.disabled = true;

            break;

        case STATES.CONNECTED:

            updateRelayStatus("🟢 Relay Connected");
            updateLaptopStatus("🟢 Laptop Online");
            updateActionStatus("");
            lockButton.disabled = false;

            break;

        case STATES.WAITING:

            updateRelayStatus("🟢 Relay Connected");
            updateLaptopStatus("🟢 Laptop Online");
            updateActionStatus("📤 Sending Lock...");
            lockButton.disabled = true;

            break;

        case STATES.LOCK_SUCCESS:

            updateRelayStatus("🟢 Relay Connected");
            updateLaptopStatus("🟢 Laptop Online");
            updateActionStatus("✅ Laptop Locked");
            updateLastAction("Laptop Locked");
            lockButton.disabled = false;

            break;

        case STATES.LAPTOP_OFFLINE:

            updateRelayStatus("🟢 Relay Connected");
            updateLaptopStatus("🔴 Laptop Offline");
            updateActionStatus("❌ Laptop Offline");
            lockButton.disabled = true;

            break;

        case STATES.TIMEOUT:

            updateRelayStatus("🟢 Relay Connected");
            updateLaptopStatus("🟢 Laptop Online");
            updateActionStatus("⏰ Laptop did not respond");
            lockButton.disabled = false;

            break;

        case STATES.EXEC_FAILED:

            updateRelayStatus("🟢 Relay Connected");
            updateLaptopStatus("🟢 Laptop Online");
            updateActionStatus("❌ Lock Failed");
            lockButton.disabled = false;

            break;

        case STATES.DISCONNECTED:

            updateRelayStatus("🔴 Relay Disconnected");
            updateLaptopStatus("⚪ Unknown");
            updateActionStatus("Ready");
            lockButton.disabled = true;

            break;

    }

}

// --------------------------------------------------
// Dispatch Messages
// --------------------------------------------------

function dispatch(data) {

    switch (data.type) {

        case "STATUS":

            handleStatus(data);
            break;

        case "RESULT":

            handleResult(data);
            break;

        default:

            console.log("Unknown message:", data);

    }

}

// --------------------------------------------------
// STATUS Messages
// --------------------------------------------------

function handleStatus(data) {

    if (data.laptop === "ONLINE") {

        setState(STATES.CONNECTED);

    }
    else {

        setState(STATES.LAPTOP_OFFLINE);

    }

}

// --------------------------------------------------
// RESULT Messages
// --------------------------------------------------

function handleResult(data) {

    if (data.success) {

        setState(STATES.LOCK_SUCCESS);

        return;

    }

    switch (data.reason) {

        case "LAPTOP_OFFLINE":

            setState(STATES.LAPTOP_OFFLINE);
            break;

        case "TIMEOUT":

            setState(STATES.TIMEOUT);
            break;

        case "EXEC_FAILED":

            setState(STATES.EXEC_FAILED);
            break;

        default:

            console.log("Unknown failure reason:", data.reason);

    }

}

// --------------------------------------------------
// WebSocket
// --------------------------------------------------

let socket = null;

// --------------------------------------------------
// Connect
// --------------------------------------------------

function connect() {

    setState(STATES.CONNECTING);

    socket = new WebSocket(config.RELAY_URL);

    socket.onopen = () => {

        console.log("Connected to relay");

        socket.send(JSON.stringify({

            type: "REGISTER",
            role: "PHONE"

        }));

    };

    socket.onmessage = (event) => {

        try {

            const data = JSON.parse(event.data);

            console.log(data);

            dispatch(data);

        }

        catch {

            console.log("Invalid JSON");

        }

    };

    socket.onclose = () => {

        console.log("Disconnected");

        setState(STATES.DISCONNECTED);

        setTimeout(connect, 5000);

    };

    socket.onerror = (err) => {

        console.log(err);

    };

}

// --------------------------------------------------
// Lock Button
// --------------------------------------------------

lockButton.addEventListener("click", () => {

    if (socket.readyState !== WebSocket.OPEN) {

        return;

    }

    setState(STATES.WAITING);

    socket.send(JSON.stringify({

        type: "LOCK"

    }));

});

// --------------------------------------------------
// Start App
// --------------------------------------------------

connect();