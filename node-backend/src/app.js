// create server
const express = require('express');




const app = express();

const notes =[]
app.use(express.json())// midlewa for parsing application/json


/*post */
app.post('/notes', (req, res) => {

    //console.log(req.body);
    const note = req.body;
    notes.push(note);
    res.status(201).json({message: 'Note created successfully'});
})

//get (show /fatch)
app.get('/notes', (req, res) => {
    res.status(200).json({message: 'Notes retrieved successfully', notes: notes });


})

//delete
app.delete('/notes/:index',(req,res) => {
    const index = req.params.index;//index=12,2 ,23
    delete notes[index];
    res.status(200).json({message: 'Note deleted successfully'})

})


//update
app.patch('/notes/:index',(req,res) => {
    const index = req.params.index
    const description = req.body.description
    
    notes[index].description = description
    res.status(200).json({message: 'Note updated successfully'});
})
module.exports = app;// export
