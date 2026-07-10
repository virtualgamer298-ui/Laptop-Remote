const express = require("express");
const PORT = process.env.PORT || 3000;
const app = express();
app.use(express.json());

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/webpage.html");
});

app.listen(PORT, () => {
    console.log("Server started on port :",PORT);
});

