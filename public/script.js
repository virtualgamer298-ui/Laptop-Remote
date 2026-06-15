const lockButton = document.getElementById("lockBtn");

lockButton.addEventListener("click", async () => {
    console.log("Sending request...");

    const response = await fetch("/lock", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        key: "broLock2026"
    })
});

    const message = await response.text();

    console.log(message);
});