const mongoose = require('mongoose');
const shortid = require('shortid');

const linkSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: function() { return !this.content; }
  },
  content: {
    type: String,
    required: function() { return !this.originalUrl; }
  },
  shortId: {
    type: String,
    required: true,
    default: shortid.generate
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  visits: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model('Link', linkSchema);
