const { exec } = require("child_process")
const express = require("express");

const app = express();

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/webpage.html");
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});

app.get("/lock", (req, res) => {
    console.log("Lock request received");

    exec("rundll32.exe user32.dll,LockWorkStation");

   res.send("Laptop locked");
});