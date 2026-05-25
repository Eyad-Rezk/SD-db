const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    name: String,
    image_url: String
});

module.exports = mongoose.model('vegetables', schema);