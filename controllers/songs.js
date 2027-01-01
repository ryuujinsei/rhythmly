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

module.exports = {
    index,
    showNewForm,
    creat

}