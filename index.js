const express = require('express');
const app = express();
const port = 4000;

app.use(express.json());

const requestLogger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};

app.use(requestLogger); // second middleware

const timestampMiddleware = (req, res, next) => {
    const currentTime = new Date().toISOString();
    req.requestTime = currentTime;   // store time in request object
    console.log(`Request received at: ${currentTime}`);
    next();
};

app.use(timestampMiddleware); // third middleware

app.get('/', (req, res) => {
    res.send('Welcome to the homepage');
});

app.get('/about', (req, res) => {
    res.send({
        message: 'This is the about page',
        time: req.requestTime
    });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
