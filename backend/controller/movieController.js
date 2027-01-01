const Movie = require('../models/movieModel');

// Get all movies
exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: movies.length, data: movies });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add new movie
exports.createMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json({ success: true, data: movie, message: 'Movie created successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Seed default movies into database if empty
exports.seedMovies = async (req, res) => {
  try {
    const count = await Movie.countDocuments();
    if (count > 0) {
      return res.status(200).json({ success: true, message: 'Movies already seeded in database' });
    }

    const defaultMovies = [
      {
        title: "Namit Malhotra's Ramayana",
        imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-NDUwSysgTGlrZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00451914-znvcyrkyzf-portrait.jpg',
        watchUrl: 'https://in.bookmyshow.com/movies/bengaluru/namit-malhotras-ramayana/ET00451914',
        rating: '9.8/10',
        votes: '450K+ Likes',
        languages: ['Hindi', 'Telugu', 'Kannada', 'Tamil', 'Malayalam'],
        formats: ['2D', '3D', 'IMAX 3D', 'Dolby Cinema'],
        genre: ['Action', 'Adventure', 'Mythological'],
        duration: '3h 15m'
      },
      {
        title: 'Movie Premiere 2',
        imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC4xLzEwICAxMC43SysgVm90ZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00509047-mjftsqypsj-portrait.jpg',
        rating: '8.1/10',
        votes: '10.7K+ Votes',
        languages: ['Hindi', 'English'],
        formats: ['2D', '3D']
      },
      {
        title: 'Movie Premiere 3',
        imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTUzSysgTGlrZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00483565-yursfrjwxw-portrait.jpg',
        rating: '9.0/10',
        votes: '153K+ Likes',
        languages: ['Telugu', 'Hindi'],
        formats: ['2D']
      }
    ];

    await Movie.insertMany(defaultMovies);
    res.status(201).json({ success: true, message: 'Default movies seeded successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
