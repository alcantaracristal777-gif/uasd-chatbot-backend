const express = require("express");
const bodyParser = require("body-parser");
const Groq = require("groq-sdk");

const app = express();
app.use(bodyParser.json());

// 🔧 Configuración de CORS
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

// Cliente de Groq con tu API Key
const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Endpoint del chatbot
app.post("/ask", async (req, res) => {
  const question = req.body.question;

  try {
    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant", // ✅ modelo actualizado
      messages: [
        { role: "system", content: "Eres un chatbot experto en el Estatuto Orgánico de la UASD." },
        { role: "user", content: question }
      ]
    });

    res.json({ answer: completion.choices[0].message.content });
  } catch (error) {
    console.error("❌ Error en Groq:", error);
    res.json({ answer: "Error al procesar la consulta." });
  }
});

// Iniciar servidor
app.listen(3000, () => {
  console.log("🚀 Servidor backend corriendo en http://localhost:3000");
});
