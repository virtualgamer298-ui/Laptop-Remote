const lockButton = document.getElementById("lockBtn");

lockButton.addEventListener("click", async () => {
    console.log("Sending request...");

    const response = await fetch("/lock?key=broLock2026");

    const message = await response.text();

    console.log(message);
});