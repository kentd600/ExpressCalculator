const express = require('express');

const app = express();

const parseNums = (numStr) => {
    return numStr.split(',').map((n) => {
        let parsed = parseInt(n);
        if (Number.isNaN(parsed)) throw new Error('Input contained non-number value.');
        return parsed;
    });
}

const calcMean = (numArr) => numArr.reduce((acc, cur) => acc + cur) / numArr.length;

const calcMedian = (numArr) => {
    const sorted = [...numArr].sort((a, b) => a - b);
    const mid = sorted.length / 2;
    if (sorted.length % 2 === 0) {
        return (sorted[mid] + sorted[mid - 1]) / 2;
    }
    else {
        return sorted[Math.floor(mid)];
    }
}

const calcMode = (numArr) => {
    if (numArr.length === 1) return numArr;
    const numFrequency = {};
    for (const n of numArr) {
        if (!numFrequency[n]) {
            numFrequency[n] = 1;
        }
        else {
            numFrequency[n] += 1;
        }
    }
    const numFrequencyArr = Object.entries(numFrequency).sort((a, b) => b[1] - a[1]);
    if (numFrequencyArr[0][1] === numFrequencyArr[numFrequencyArr.length - 1][1]) return [];
    const result = [parseInt(numFrequencyArr[0][0])]
    for (let i = 1; i < numFrequencyArr.length; i++) {
        if (numFrequencyArr[i][1] === numFrequencyArr[0][1]) {
            result.push(parseInt(numFrequencyArr[i][0]));
        }
        else {
            return result;
        }
    }
}

app.get('/mean', (req, res) => {
    const { nums } = req.query;
    if (!req.query.nums) {
        return res.status(400).json({ error: 'Bad request! Numbers required.' });
    }
    else {
        try {
            const parsedNums = parseNums(nums);
            const mean = calcMean(parsedNums);
            return res.status(200).json({ mean });
        }
        catch (err) {
            return res.status(400).json({ error: `Bad request! ${err.message}` });
        }
    }
})

app.get('/median', (req, res) => {
    const { nums } = req.query;
    if (!req.query.nums) {
        return res.status(400).json({ error: 'Bad request! Numbers required.' });
    }
    else {
        try {
            const parsedNums = parseNums(nums);
            const median = calcMedian(parsedNums);
            return res.status(200).json({ median });
        }
        catch (err) {
            return res.status(400).json({ error: `Bad request! ${err.message}` });
        }
    }
})

app.get('/mode', (req, res) => {
    const { nums } = req.query;
    if (!req.query.nums) {
        return res.status(400).json({ error: 'Bad request! Numbers required.' });
    }
    else {
        try {
            const parsedNums = parseNums(nums);
            const mode = calcMode(parsedNums);
            return res.status(200).json({ mode });
        }
        catch (err) {
            return res.status(400).json({ error: `Bad request! ${err.message}` });
        }
    }
})

app.get('/all', (req, res) => {
    const { nums } = req.query;
    if (!req.query.nums) {
        return res.status(400).json({ error: 'Bad request! Numbers required.' });
    }
    else {
        try {
            const parsedNums = parseNums(nums);
            const mean = calcMean(parsedNums);
            const median = calcMedian(parsedNums);
            const mode = calcMode(parsedNums);
            return res.status(200).json({ mean, median, mode });
        }
        catch (err) {
            return res.status(400).json({ error: `Bad request! ${err.message}` });
        }
    }
})

app.use((req, res) => {
    res.status(404).json({ error: 'Bad request! No such endpoint.' });
})

app.listen(3000);