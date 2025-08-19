const dotenv = require('dotenv');
dotenv.config(); // this loads in our env variable from .env file
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const morgan = require('morgan');
const petRouter = require('./controllers/pets.js')
const cors = require('cors')

// Middlewares
app.use(cors({ // cors allows other websites other than port 3000 to access our API.  We can also restrict to specific url's using "origin" and passing the url we want to grant access to.  So right now, only localhost:5173 can access our API.
    // app.use(cors()) with no arguments means any url or server can access our API
    origin: 'http://localhost:5173'
}))

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.use(express.json()); // allows our req.body to accept json data
app.use(morgan('dev')); // log the incoming request to our consoles

// Routes go here

app.use('/pets', petRouter) // /pets/ + any URL in petRouter






app.listen(3000, () => {
  console.log('The express app is ready!');
});
