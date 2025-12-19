const express = require("express");
const axios = require("axios");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

const SECRET = "mysecret";

app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const response = await axios.get("http://user-service:3000/users");
  const user = response.data.find(
    u => u.username === username && u.password === password
  );

  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ username }, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

app.listen(3001, () => console.log("Auth Service running on 3001"));


