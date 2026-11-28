import express from 'express';

const toke = Math.floor(Math.random() * (100000));

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  console.log("Hello!");
  const token = req.headers['token'];
  console.log(`Token is ${token} and toke is ${toke} and ${typeof(token)} vs ${typeof(toke)}`);
  if (Number(token) !== toke) {
    res.set('tokenReq', toke);
    // return res.status(403).json({ error: "Forbidden" });
    res.send("Forbidden");
  } else {
    res.send("Welcome to Test website");
  }
});

app.listen(PORT, () => {
  console.log("The server has started");
});
