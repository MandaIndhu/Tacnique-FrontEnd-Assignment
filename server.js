const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

const API =
"https://jsonplaceholder.typicode.com/users";


app.get("/users", async (req, res) => {

  const response =
  await axios.get(API);

  const users =
  response.data.map(user => {

    const names =
    user.name.split(" ");

    return {

      id: user.id,

      firstName:
      names[0],

      lastName:
      names.slice(1).join(" "),

      email:
      user.email,

      department:
      user.company.name

    };

  });

  res.json(users);

});


app.post("/users",
async (req, res) => {

const response =
await axios.post(
API,
req.body
);

res.json(response.data);

});


app.put("/users/:id",
async (req, res) => {

const response =
await axios.put(

`${API}/${req.params.id}`,

req.body

);

res.json(response.data);

});


app.delete(
"/users/:id",

async (req, res) => {

await axios.delete(

`${API}/${req.params.id}`

);

res.json({

message:
"Deleted"

});

});



app.listen(5000, () => {

console.log(

"Server running on port 5000"

);

});