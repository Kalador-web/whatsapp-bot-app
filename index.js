const express = require('express');
require('dotenv').config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const WEBHOOK_TOKEN = process.env.WEBHOOK_TOKEN || "mi_token_secreto_123";

// 1. Ruta de verificación para Meta (Método GET)
app.get('/webhook', (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token) {
        if (mode === 'subscribe' && token === WEBHOOK_TOKEN) {
            console.log('¡Webhook verificado con éxito!');
            return res.status(200).send(challenge);
        } else {
            return res.sendStatus(403);
        }
    }
});

// 2. Ruta donde llegarán los mensajes de los usuarios (Método POST)
app.post('/webhook', (req, res) => {
    const body = req.body;

    // Imprimimos en consola para ver qué nos envía WhatsApp
    console.log('Mensaje recibido:', JSON.stringify(body, null, 2));

    // Respondemos con un 200 OK para decirle a Meta que recibimos el mensaje
    res.sendStatus(200);
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});