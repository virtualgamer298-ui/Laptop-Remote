const socket = new WebSocket(
    "ws://192.168.100.6:8080");

const status = document.getElementById("status");

const lockBtn = document.getElementById("lockBtn");


function updateStatus(text) {

    status.innerText = text;

}

socket.onopen = () => {
    socket.send(
        JSON.stringify({

            type: "REGISTER",

            role: "PHONE"

        })

    );
    updateStatus("🟢 Connected"); {
        console.log("connected to relay")

        lockBtn.disabled = false
    }
};
socket.onclose = () => {

    lockBtn.disabled = true

    updateStatus("🔴 Disconnected"); {
        console.log("disconnected from relay")
    }

};

socket.onerror = () => {
    lockBtn.disabled = true
    updateStatus("❌ Connection Error"); {
        console.log("error occured")
    }

};

lockBtn.addEventListener("click", () => {

    updateStatus("📤 Sending LOCK...");

    socket.send(

        JSON.stringify({

            type: "LOCK"

        })

    );

});

socket.onmessage = (event) => {

    const data = JSON.parse(event.data); {

        if (data.type === "LOCK_SUCCESS") {

            updateStatus(
                "✅ Laptop Locked"
            );

        } else {

            lockBtn.disabled = false;

            updateStatus(
                "❌ Lock Failed"
            );

        }

    }

}
