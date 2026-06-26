const status = document.getElementById("status");

const lockBtn = document.getElementById("lockBtn");

const socket = new WebSocket(
    "ws://192.168.100.6:8080"
);

socket.onopen = () => {
    socket.send(

    JSON.stringify({

        type: "REGISTER",

        role: "PHONE"

    })

);
    status.innerText =
      "🟢 Connected"; {
        console.log("connected to relay")
      }
};
socket.onclose = () => {

    status.innerText =
    "🔴 Disconnected"; {
        console.log("disconnected from relay")
    }

};

socket.onerror = () => {

    status.innerText =
    "❌ Connection Error"; {
        console.log("error occured")
    }

};