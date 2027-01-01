const Song = require('../models/song')

const index = async (req , res) => {
    const allSongs = await Song.find()
    res.render('songs/index.ejs', {songs: allSongs})
}

const showNewForm = (req,res) => {
    res.render('songs/new.ejs')
}

const creat = async (req, res) => {
    if (req.body.coverImage === '') {
    delete req.body.coverImage
}
    const createdSong = await Song.create(req.body)
    console.log(createdSong);
    res.redirect('/songs')
}

const show = async (req, res) => {
    const foundSong = await Song.findById(req.params.songId)
    if (!foundSong) {
        return res.render('error.ejs', {message: 'Song not found'})
    }
    res.render('songs/show.ejs', {song: foundSong})
}

module.exports = {
    index,
    showNewForm,
    creat,
    show

}