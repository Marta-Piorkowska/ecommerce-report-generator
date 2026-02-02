const express = require('express');
const auth = require('./routes/auth');

const app = express();

app.use(express.json());

app.use('/', auth);

app.get('/health', (req, res) => res.json({ status: 'OK' }));
app.use((req, res) => {
   res.redirect('/');
});

module.exports = app;
