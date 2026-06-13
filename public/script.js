const lockButton = document.getElementById("lockBtn");

lockButton.addEventListener("click", async () => {
    console.log("Sending request...");

    const response = await fetch("/lock");

    const message = await response.text();

    console.log(message);
});