const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  imageUrl: { type: String, required: true },
  watchUrl: { type: String },
  rating: { type: String, default: '9.0/10' },
  votes: { type: String, default: '10K+ Votes' },
  languages: [{ type: String }],
  formats: [{ type: String }], // '2D', '3D', 'IMAX 3D', etc.
  duration: { type: String, default: '2h 45m' },
  genre: [{ type: String }],
  releaseDate: { type: String, default: 'In Cinemas' },
  cast: [{
    name: String,
    role: String,
    img: String
  }],
  crew: [{
    name: String,
    role: String,
    img: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Movie', movieSchema);
