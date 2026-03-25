import express from "express";
const app = express();
app.use(express.json());

app.post("/telemetria", (req, res) => {
  console.log("Dados recebidos:", req.body);
  res.json({ status: "OK", recebido: req.body });
});

app.get("/", (req, res) => {
  res.send("API do Robô funcionando!");
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
