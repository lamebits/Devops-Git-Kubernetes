const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/usersdb")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const UserSchema = new mongoose.Schema({
  username: String,
  password: String
});

const User = mongoose.model("User", UserSchema);

app.post("/signup", async (req, res) => {
  const { username, password } = req.body;

  const exists = await User.findOne({ username });
  if (exists) return res.status(400).json({ message: "User exists" });

  await User.create({ username, password });
  res.json({ message: "User created" });
});

app.get("/users", async (req, res) => {
  const users = await User.find({});
  res.json(users);
});

app.listen(3000, () => console.log("User Service running on 3000"));


