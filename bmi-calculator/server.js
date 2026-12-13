
const express = require('express');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/result.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'result.html'));
});

app.post('/calculate-bmi', (req, res) => {

    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (
        !req.body.weight ||
        !req.body.height ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(
            'Invalid input. Please provide valid weight and height values.'
        );
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    let category;

    if (bmi < 18.5) {
        category = 'underweight';
    } else if (bmi < 25) {
        category = 'normal';
    } else if (bmi < 30) {
        category = 'overweight';
    } else {
        category = 'obese';
    }

    res.redirect(
        `/result.html?bmi=${bmi.toFixed(1)}&category=${category}`
    );
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
