const Song = require('../models/song')

const index = (req , res) => {
    res.render('songs/index.ejs')
}

module.exports = {
    index
}