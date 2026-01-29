const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userrouter = require('./router/userrouter');
const app = express();
const dotenv = require('dotenv');



dotenv.config();


mongoose.connect("mongodb://localhost:27017/Users")
    .then(() => {
        console.log('MongoDBga ulandi ddmuuuuuu')
    })
    .catch((err) => {
        console.log(err);
    });

app.use(express.json());
app.use(cors());
app.use(express.static("view"));
app.use("/users", userrouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serverni ${PORT}-portda yugurvotti`);
});