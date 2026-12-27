const express = require("express")
const app = express()

const cors = require("cors")
app.use(cors())
app.use(express.static('dist'))
app.use(express.json())

let notes = [
  {
    id: "1",
    content: "HTML is easy",
    important: true
  },
  {
    id: "2",
    content: "Browser can execute only JavaScript",
    important: false
  },
  {
    id: "3",
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true
  }
]

app.get( '/', (request, response) => {
    response.send('<h1>Hello World!</h1>')
})

app.get('/api/notes', (request, response) => {
    response.json(notes)
})

app.get('/api/notes/:id', (request, response) => {
    const id = request.params.id
    
    const note = notes.find( n => n.id === id )

    if (note) {
        response.json(note)
    } else {
        response.status(404).end()
    }
})

app.delete ('/api/notes/:id', (request, response) => {
    const id = request.params.id

    noteTemp = notes.find(n => n.id === id)
    //const noteToDelete = notes.find( n => n.id === id)

    notes = notes.filter(n => n.id != id)
    response.status(204).end()
})

const generateID = () => {
    return notes.length > 0
        ? String(Math.max(...notes.map( n => Number(n.id) )) + 1)
        : String(1)
}

app.post('/api/notes',(request, response) => {

    //const newNote = request.body
    const body = request.body

    if (!body.content) {
        return response.status(404).json({
            error: "no content"
        })
    }
    
    const newNote = {
        content: body.content,
        important: body.important || false,
        id: generateID(),
    }
    

    notes = notes.concat(newNote)
    console.log(newNote)
    response.json(newNote)
    //response.status(200)


})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})