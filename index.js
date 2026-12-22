const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
app.use(cors());
app.use(bodyParser.json());
const port = 3000;

// app.get("/", (req, res) => {
//   const fruit = {
//     name: "ada",
//     price: 220,
//   };
//   res.send(fruit);
// });
// app.get("/fruits/banana", (req, res) => {
//   res.send({ fruit: "banana", qty: 1000, price: 10000 });
// });
const users = ["Md.", "Rafiqul", "Islam"];
app.get("/users/:id", (req, res) => {
  const { id } = req.params;
  const name = users[id];
  console.dir(id, name);
  res.send({ id, name });
  req.body;
});
app.post("/addUser", (req, res) => {
  console.log("post request sent");
  console.log("data received from input text box to nodejs server", req.body);
  // save to database
  const user = req.body;
  user.id = 55;
  console.log("added id to user data received from front to back ");
  res.send(user);
});

// app.post("/addUser", (req, res) => {
//   console.log("post request sent");
//   console.log("data received", req.body);
//   // save to database
//   const user = req.body;
//   user.id = 55;
//   res.send(user);
// });

// app.post("/addUser", (req, res) => {
//   const user = req.body;
//   user.id = 55;
//   console.log("data received", req.body);
//   res.send(user);
// });
app.listen(port, () => console.log(`Example app listening on port ${port}!`));
