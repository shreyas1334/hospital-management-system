const express = require("express");
const mysql = require("mysql2");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "hospital"
});

db.connect(err => {
  if (err) {
    console.log("DB Error:", err);
    return;
  }
  console.log("MySQL Connected");
});

/* CREATE */
app.post("/patients", (req, res) => {
  const { name, age } = req.body;

  db.query(
    "INSERT INTO patients (name, age) VALUES (?, ?)",
    [name, age],
    () => res.send("Patient added")
  );
});

/* READ */
app.get("/patients", (req, res) => {
  db.query("SELECT * FROM patients", (err, rows) => {
    res.json(rows);
  });
});

/* UPDATE */
app.put("/patients/:id", (req, res) => {
  const { name, age } = req.body;
  const { id } = req.params;

  db.query(
    "UPDATE patients SET name=?, age=? WHERE id=?",
    [name, age, id],
    () => res.send("Patient updated")
  );
});

/* DELETE */
app.delete("/patients/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM patients WHERE id=?",
    [id],
    () => res.send("Patient deleted")
  );
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
