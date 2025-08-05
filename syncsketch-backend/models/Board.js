const mongoose = require('mongoose');

const boardSchema = new mongoose.Schema({

  boardName: {
    type: String,
    required: true,
  },
  owner: {
    type: String,
    required: true,
  },
  collaborators: {
    type: Array,
  }

});

module.exports = mongoose.model('Board', boardSchema);