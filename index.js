if (process.env.NODE_ENV !== 'production') {
    require('dotenv').config()
}
const express = require('express')
const app = express()
const expresslay = require('express-ejs-layouts')
const mong = require('mongoose')
console.log("DATABASE_URL is:", process.env.DATABASE_URL);
mong.connect(process.env.DATABASE_URL, { useNewUrlParser: true })
const db = mong.connection
db.on('error', error => console.error(error))
db.on('open', () => console.log("connected"))
const indexrout = require('./routes/index')

app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')
app.set('layout', 'layouts/layout')
app.use(expresslay)
app.use(express.static('public'))
app.use('/', indexrout)
app.listen(process.env.PORT || 3000)

