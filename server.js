import express from 'express';

import bodyParser from 'body-parser';
let sports = ['Soccer', 'Handball', 'Volleyball', 'Cricket', 'Swimming'];

const app = express();

const PORT = 8080;
app.use(bodyParser.json());

// This is the get request to get the whole array
app.get("/api/christopheresguerraitems", (req, res) => {
    try {
        res.json({ sportsName: sports });
     } catch (error) {
        res.json({ message : error.message });
    }
});

//This would be the get request to get a specific item in the array by index number
app.get("/api/christopheresguerraitems/:id", (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        if (Number.isNaN(id) || id < 0 || id >= sports.length) {
            return res.status(404).json({ error: 'Not Found' });
        }
        res.json({ sportsName: sports[id] });
    } catch (error) {
        res.json({ message : error.message });
    }
});

// This would be the post request to add a new item to the array
app.post("/api/christopheresguerraitems", (req, res) => {
    try {
        const sportsName = req.body.sportsName;
        if (!sportsName || typeof sportsName !== 'string') {
            return res.status(400).json({ error: 'Invalid item' });
        }
        sports.push(sportsName);
        res.status(201).json({ sportsName: sports  });
        
      } catch (error) {
        res.json({ message : error.message });
    }
});

// This would be the put request to update a specific item in the array by index number
app.put("/api/christopheresguerraitems/:id", (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const updatedItem = req.body.sportsName;
        if (Number.isNaN(id) || id < 0 || id >= sports.length) {
            return res.status(404).json({ error: 'Not Found' });
        }
        if (!updatedItem || typeof updatedItem !== 'string') {
            return res.status(400).json({ error: 'Invalid item' });
        }
        sports[id] = updatedItem;
        res.json({ sportsName: updatedItem });
    } catch (error) {
        res.json({ message : error.message });
    }
});

// This would be the delete request to delete a specific item in the array by index number
app.delete("/api/christopheresguerraitems/:id", (req, res) => {
    try {
        //Make sure that the req parameter can match the required format
        const id = parseInt(req.params.id, 10);
        sports.splice(id, 1);
        res.status(204).send();
    } catch (error) {
        res.json({ message : error.message });
    }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));


