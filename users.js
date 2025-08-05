//Create a nodejs service to load and create users
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;
const users = [];

app.use(bodyParser.json());

app.get('/users', (req, res) => {
    res.json(users);
});

app.post('/users', (req, res) => {
    const user = req.body;
    if (!user.name || !user.email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }
    users.push(user);
    res.status(201).json(user);
}); 

app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id, 10);
    const user = users[userId];
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
}); 

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});