const SECRET_KEY = "broLock2026";
const { exec } = require("child_process")
const express = require("express");
const app = express();
app.use(express.json());

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/webpage.html");
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});

app.post("/lock", (req, res) => {
    const key = req.body.key;

    if (key !== SECRET_KEY) {
    return res.status(403).send("Access denied");
}

    console.log("Lock request received");

    exec("rundll32.exe user32.dll,LockWorkStation");

   res.send("Laptop locked");
});