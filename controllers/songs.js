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
    req.body.owner = req.session.user._id
    const createdSong = await Song.create(req.body)
    console.log(createdSong);
    res.redirect('/songs')
}

const show = async (req, res) => {
    const foundSong = await Song.findById(req.params.songId).populate('owner', 'username')
    if (!foundSong) {
        return res.render('error.ejs', {message: 'Song not found'})
    }

    let userHasFavorited = false
    if (req.session.user) {
        userHasFavorited = foundSong.favoritedByUsers.includes(req.session.user._id)
    }
    res.render('songs/show.ejs', {song: foundSong, userHasFavorited: userHasFavorited})
}

const edit = async (req, res) => {
    const foundSong = await Song.findById(req.params.songId)
    if(!foundSong) {
        return res.render('error.ejs', {message: 'Song not found'})
    }
    if (foundSong.owner.equals(req.session.user._id) === false) {
        return res.render('error.ejs', {message: 'Only the owner can do this'})
    }
    res.render('songs/edit.ejs', {song: foundSong})
}

const update = async (req, res) => {
    const foundSong = await Song.findById(req.params.songId)
    if (!foundSong) {
        return res.render('error.ejs', {message: 'Song not found'})
    }
    if (foundSong.owner.equals(req.session.user._id) === false) {
        return res.render('error.ejs', {message: 'Only the owner can do this'})
    }

    await Song.findByIdAndUpdate(req.params.songId, req.body)
    res.redirect(`/songs/${req.params.songId}`)
}

const deleteSong = async (req, res) => {
    const foundSong = await Song.findById(req.params.songId)
    if (!foundSong) {
        return res.render('error.ejs', {message: 'Song not found'})
    }
    if (foundSong.owner.equals(req.session.user._id) === false) {
        return res.render('error.ejs', {message: 'Only the owner can do this'})
    }

    await Song.findByIdAndDelete(req.params.songId)
    res.redirect('/songs')
}

const favorite = async (req, res) => {
    const foundSong = await Song.findById(req.params.songId)
    if (!foundSong) {
        return res.render('error.ejs', {message: 'Song not found'})
    }

    foundSong.favoritedByUsers.addToSet(req.session.user._id)
    await foundSong.save()
    res.redirect(`/songs/${req.params.songId}`)
}

const unfavorite = async (req, res) => {
    const foundSong = await Song.findById(req.params.songId)
    if (!foundSong) {
        return res.render('error.ejs', {message: 'Song not found'})
    }

    foundSong.favoritedByUsers.pull(req.session.user._id)
    await foundSong.save()
    res.redirect(`/songs/${req.params.songId}`)
}

module.exports = {
    index,
    showNewForm,
    creat,
    show,
    edit,
    update,
    deleteSong,
    favorite,
    unfavorite

}