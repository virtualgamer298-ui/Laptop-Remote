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
    updateStatus("🟢 Connected"); 
        console.log("connected to relay")

        lockBtn.disabled = false
    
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

    lockBtn.disabled = true

    socket.send(

        JSON.stringify({

            type: "LOCK"

        })

    );

});

socket.onmessage = (event) => {

    const data = JSON.parse(event.data);

    if (data.type === "STATUS") {

        if (data.laptop === "ONLINE") {

            updateStatus(
                "🟢 Laptop Online"
            );

        }

        else {

            updateStatus(
                "🔴 Laptop Offline"
            );

        }

        return;

    }


    if (data.type === "RESULT") {
        if (data.command === "LOCK") {
            if (data.success) {
                lockBtn.disabled = false;
                updateStatus(
                    "Laptop Locked"
                )
            }
            else {
                lockBtn.disabled = false;
                updateStatus(
                    "❌ Lock Failed"
                );

            }
        }
    }
    if (data.reason === "LAPTOP_OFFLINE") {
        updateStatus(
            "LAPTOP IS OFFLINE"
        )
    }

}

