const express = require("express");
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send(`<html><body><h1>Roll No: 24WH1A05T3 (h3)</h1><p>Welcome to exp10-express-crud.</p></body></html>`);
});


let students = [
  { id: 1, name: "Aditi Sharma", email: "aditi@example.com" },
  { id: 2, name: "Raj Gupta", email: "raj@example.com" }
];

app.get("/students", (req, res) => res.json(students));
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));
  return student ? res.json(student) : res.status(404).json({ error: "Not found" });
});
app.post("/students", (req, res) => {
  const { name, email } = req.body;
  const id = students.length ? students[students.length - 1].id + 1 : 1;
  const student = { id, name, email };
  students.push(student);
  res.status(201).json(student);
});
app.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ error: "Not found" });
  Object.assign(student, req.body);
  res.json(student);
});
app.delete("/students/:id", (req, res) => {
  students = students.filter(s => s.id !== Number(req.params.id));
  res.status(204).end();
});

app.listen(3002, () => console.log("Express CRUD API running at http://localhost:3002"));
