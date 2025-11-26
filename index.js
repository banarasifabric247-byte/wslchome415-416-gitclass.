const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');



// To make Executable Function
const server = express();

// parse requests of content-type - application/json
server.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
server.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
server.use(bodyParser.json());

// Enable CORS for all routes
server.use(cors());


server.get('/', (request, response) => {
    response.send('Hello, World!');
})

// website URL




// Application URL




// Backend URL
require('./src/routes/backend/default.routes');





server.listen(3001, () => {

    mongoose.connect('mongodb://127.0.0.1:27017/monsta_online')
   .then(() => console.log('Connected!'))
   .catch((error)=>console.log(error));
   
   
    console.log('Server is running on port 3001.');
})