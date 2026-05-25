const express = require('express');
const app = express();
const port = 3000;

const mongoose = require('mongoose');
const multer = require('multer');

require('dotenv').config();

// Models
const Vegetable = require('./models/vegetable');
const Fruit = require('./models/fruit');
const Animal = require('./models/animal');
const Job = require('./models/job');
const Colour = require('./models/colour');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err));

// Multer Setup
const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },

    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }

});

const upload = multer({ storage: storage });

// Routes
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/views/index.html');
});

// Submit Route
app.post('/submit', upload.single('photo'), async (req, res) => {

    try {

        const { category, name } = req.body;

        const imagePath = req.file.path;

        let newData;

        // Save to correct collection
        if (category === 'vegetables') {

            newData = new Vegetable({
                name: name,
                image_url: imagePath
            });

        } else if (category === 'fruits') {

            newData = new Fruit({
                name: name,
                image_url: imagePath
            });

        } else if (category === 'animals') {

            newData = new Animal({
                name: name,
                image_url: imagePath
            });

        } else if (category === 'jobs') {

            newData = new Job({
                name: name,
                image_url: imagePath
            });

        } else if (category === 'colours') {

            newData = new Colour({
                name: name,
                image_url: imagePath
            });

        } else {

            return res.status(400).send('Invalid category');
        }

        await newData.save();

        console.log('Data saved successfully');

        res.send('Image uploaded successfully');

    } catch (err) {

        console.log(err);

        res.status(500).send('Server Error');
    }
});

// Server
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});