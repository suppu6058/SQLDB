const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

/* CREATE */
app.post('/teachers', (req, res) => {
  const { name, department, subject } = req.body;

  const sql = "INSERT INTO teachers (name, department, subject) VALUES (?, ?, ?)";

  db.query(sql, [name, department, subject], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Teacher Added Successfully" });
  });
});


/* READ */
app.get('/teachers', (req, res) => {
  db.query("SELECT * FROM teachers", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


/* UPDATE */
app.put('/teachers/:id', (req, res) => {
  const { name, department, subject } = req.body;
  const { id } = req.params;

  const sql = "UPDATE teachers SET name=?, department=?, subject=? WHERE id=?";

  db.query(sql, [name, department, subject, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Teacher Updated Successfully" });
  });
});


/* DELETE */
app.delete('/teachers/:id', (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM teachers WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Teacher Deleted Successfully" });
  });
});


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});