require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});


const students = [
  { _id: 1, name: 'Alice' },
  { _id: 2, name: 'Bob' },
  { _id: 3, name: 'Charlie' }
];


app.get('/api/v1/students', (req, res) => {
  res.json(students);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
