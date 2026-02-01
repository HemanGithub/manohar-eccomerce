const express = require("express");
const dotenv = require("dotenv");
const mongoose =require("mongoose");
const app = express();

const connectDB = require("./config/db");

dotenv.config();


connectDB();


app.use(express.json());


app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/products", require("./routes/productRoutes"));


app.use("/api/orders", require("./routes/productRoutes"));
app.use("/api/payment", require("./routes/paymentRoutes"));


app.get("/",(req,res)=>{
    res.send("Hero");
})

app.listen(4000,()=>{
    console.log("live at https://localhost:/4000");
});




