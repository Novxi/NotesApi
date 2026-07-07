// Basit Not (CRUD) REST API'si — Express ile.
// Veriler bellekte tutulur (demo amaçlı). Gerçek projede bir veritabanına bağlanır.
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Basit in-memory "veritabanı"
let notes = [
  { id: 1, title: "İlk not", body: "NotesApi'ye hoş geldin!", createdAt: new Date().toISOString() },
];
let nextId = 2;

// Sağlık kontrolü
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "NotesApi çalışıyor", endpoints: "/api/notes" });
});

// Tüm notları listele
app.get("/api/notes", (req, res) => {
  res.json(notes);
});

// Tek not getir
app.get("/api/notes/:id", (req, res) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ error: "Not bulunamadı" });
  res.json(note);
});

// Yeni not oluştur
app.post("/api/notes", (req, res) => {
  const { title, body } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: "'title' alanı zorunludur" });
  }
  const note = {
    id: nextId++,
    title: title.trim(),
    body: (body || "").trim(),
    createdAt: new Date().toISOString(),
  };
  notes.push(note);
  res.status(201).json(note);
});

// Not güncelle
app.put("/api/notes/:id", (req, res) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ error: "Not bulunamadı" });
  const { title, body } = req.body;
  if (title !== undefined) note.title = String(title).trim();
  if (body !== undefined) note.body = String(body).trim();
  res.json(note);
});

// Not sil
app.delete("/api/notes/:id", (req, res) => {
  const index = notes.findIndex((n) => n.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Not bulunamadı" });
  const [deleted] = notes.splice(index, 1);
  res.json({ deleted });
});

app.listen(PORT, () => {
  console.log(`NotesApi http://localhost:${PORT} adresinde çalışıyor`);
});
