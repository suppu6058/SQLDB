const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

let countries = [];

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/add-country", (req, res) => {
  countries.push(req.body);
  res.send("<h2>Data Added Successfully!</h2><a href='/'>Go Back</a>");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});