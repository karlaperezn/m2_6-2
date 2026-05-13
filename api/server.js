const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

const PORT = process.env.PORT || 3000;

const uri = "mongodb://admin:admin123@127.0.0.1:27017";
const { MongoClient } = require("mongodb");
let db;

async function start() {
  try {
    const client = await MongoClient.connect(uri);
    db = client.db("biblioteca");
    console.log("Connected to MongoDB");

    app.listen(3000, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Mongo error:", err);
  }
}

start();

//Coleccion completa
app.get("/api/libros", async (req, res) => {
  const biblioteca = await db.collection("libros").find().toArray();

  res.send(biblioteca);
});

//Libro solicitado
app.get("/api/libros/:titulo", async (req, res) => {
  const titulo = req.params.titulo;
  const libroSolicitado = await db
    .collection("libros")
    .findOne({ titulo: titulo})
    .toArray();

  res.send({data: libroSolicitado});
});

//Añadir nuevo libro
app.post("/api/nuevoLibro/:titulo", async (req, res) => {
  const titulo = req.params.titulo;
  const nuevoLibro = { titulo: titulo, estado: "sin leer" }
  const response = await db
    .collection("libros")
    .insertOne(nuevoLibro);

  res.send({data: response, status: 200, message: "Libro agregado"});
});

//Modificar estado
app.put("/api/editarLibro/:titulo/", async (req, res) => {
  const titulo = req.params.titulo;

  const estadoLeido = await db
    .collection("libros")
    .updateOne({ titulo: titulo }, { $set: { estado: "Leído" } });

  res.send({data: estadoLeido});
});

//Borrar libro
app.delete("/api/borrarLibro/:titulo", async (req, res) => {
  const titulo = req.params.titulo;
  const borrarLibro = await db
    .collection("libros")
    .deleteOne({ titulo: titulo });

  res.send({data: borrarLibro});
});

//
