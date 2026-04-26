import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();

app.use(cors());
app.use(
  bodyParser.json({
    type(req) {
      return true;
    },
  })
);
app.use(function (req, res, next) {
  res.setHeader('Content-Type', 'application/json');
  next();
});

const notes = [];
let nextId = 1;

app.get("/notes", (req, res) => {
  setTimeout(() => {
    res.send(JSON.stringify(notes));
  }, 300);
});

app.post("/notes", (req, res) => {
  notes.push({ ...req.body, id: nextId++ });
  setTimeout(() => {
    res.status(204);
    res.end();
  }, 0);
});

app.delete("/notes/:id", (req, res) => {
  const noteId = Number(req.params.id);
  const index = notes.findIndex((o) => o.id === noteId);
  if (index !== -1) {
    notes.splice(index, 1);
    res.status(204);
    res.end();
  } else {
    res.ok=false;
    res.status(404);
    res.end();
  }
});

const port = process.env.PORT || 7070;
app.listen(port, () => console.log(`The server is running on http://localhost:${port}`));
