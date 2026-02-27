const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/suggest", (req, res) => {
    const { food } = req.body;

    let suggestion = "";

    if (food.toLowerCase().includes("rice")) {
        suggestion = "You can make Fried Rice or Rice Cutlets!";
    } else if (food.toLowerCase().includes("roti")) {
        suggestion = "You can make Roti Pizza or Roti Chips!";
    } else if (food.toLowerCase().includes("bread")) {
        suggestion = "You can make Bread Upma or Sandwich!";
    } else {
        suggestion = "Try making a creative fusion dish!";
    }

    res.json({ suggestion });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});