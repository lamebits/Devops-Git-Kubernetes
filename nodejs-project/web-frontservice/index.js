const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(`
    <h2>Signup</h2>
    <form method="post" action="/signup">
      <input name="username" placeholder="username"/>
      <input name="password" placeholder="password"/>
      <button>Signup</button>
    </form>

    <h2>Login</h2>
    <form method="post" action="/login">
      <input name="username"/>
      <input name="password"/>
      <button>Login</button>
    </form>
  `);
});

app.post("/signup", async (req, res) => {
  await axios.post("http://auth.local/api/usr/signup", req.body);
  res.send("User signed up");
});

app.post("/login", async (req, res) => {
  const response = await axios.post("http://auth.local/api/auth/login", req.body);
  res.send(`JWT Token: ${response.data.token}`);
});

app.listen(3002, () => console.log("Web running on 3002"));

