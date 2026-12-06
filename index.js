import express from 'express'
import bodyParser from 'body-parser'
import https from 'https'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 3000

app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.static(__dirname))

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '/public/homepage.html'))
})

app.get('/meteorologia', (req, res) => {
    res.sendFile(path.join(__dirname, '/public/meteorologia.html'))
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})