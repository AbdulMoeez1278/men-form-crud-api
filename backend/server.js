const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// port and hostname
const port = 3000;
const hostname = "127.0.0.1";

// create a api to connect the backend with frontend after requiring the routes from other file
app.use("/api", require("./routes/userRoutes"));

// server listening
app.listen(port, hostname, () => {
  console.log(`Server is running on https://${hostname}:${port}`);
});
