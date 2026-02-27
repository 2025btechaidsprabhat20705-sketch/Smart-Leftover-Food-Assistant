const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

app.post("/suggest", (req, res) => {
  const { food } = req.body;
  let suggestion = "";

  if (!food) {
    suggestion = "Please enter a food item";
  } 
  else if (food.toLowerCase().includes("rice")) {
    suggestion = "Make Fried Rice 🍚 or Rice Cutlet 😋";
  } 
  else if (food.toLowerCase().includes("roti")) {
    suggestion = "Try Roti Pizza 🍕 or Roti Rolls 🌯";
  } 
  else if (food.toLowerCase().includes("bread")) {
    suggestion = "Make Bread Upma 🥪 or Bread Pakoda 🤤";
  } 
  else if (food.toLowerCase().includes("idli")) {
    suggestion = "Try Idli Fry 🍳 or Idli Manchurian 😋";
  } 
 else if (food.toLowerCase().includes("paneer")) {
    suggestion = "🧀 Paneer detected! You can try Paneer Sandwich 🥪 or spicy Paneer Bhurji 🍳";
}
 else {
    suggestion = `🤔 Interesting choice! Try creating something creative with ${food} 😋`;
}
  res.json({ suggestion });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});