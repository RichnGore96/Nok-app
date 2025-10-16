//server setup and connection variables

require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const PORT = process.env.PORT;

//express and cors dependencies
app.use(cors());
app.use(express.json());

//mongodb connection

const mongoose = require("mongoose");
const MONGO = process.env.MONGODB;

mongoose.set("strictQuery", false);
mongoose.connect(`${MONGO}/nok-app`);

const db = mongoose.connection;
db.once("open", () => {
  console.log(`Connected: ${MONGO}`);
});

//routes

app.listen(PORT, () => {
  console.log(`Server is on Port: ${PORT}`);
});
