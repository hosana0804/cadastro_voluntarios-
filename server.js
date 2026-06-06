const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const voluntarios = [];

app.post("/cadastrar", (req, res) => {
    voluntarios.push(req.body);
    res.json({ mensagem: "Voluntário cadastrado com sucesso!" });
});

app.get("/voluntarios", (req, res) => {
    res.json(voluntarios);
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});