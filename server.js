const express = require("express");
const cors = require('cors')

const Spends = require("./route/spend");

require("dotenv").config();
require("./database/db");

const app = express();
const port = process.env.PORT;

app.use(cors())

app.use(express.json());

app.use("/api/v1", Spends);

// app.use("/test", (req,resp)=>{
//     resp.send("api is working")
// })

app.listen(port, () => {
  console.log(`server is running on ${port} port`);
});
