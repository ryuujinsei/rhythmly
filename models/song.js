const mongoose = require('mongoose')

const songSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    artist: {
        type: String,
        required: true,
    },
    album: {
        type: String,
        required: true,
    },
    genre: {
        type: String,
        required: true,
    },
    releaseYear: {
        type: Number,
        required: true,
        min: 1900,
    },
    coverImage: {
        type: String,
        default: '/images/song-placeholder.svg',
    },
    owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
    },
    favoritedByUsers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]

}, {timestamps: true})

const Song = mongoose.model('Song', songSchema)

module.exports = Song