import express from 'express';
import cors from 'cors';
import { invoiceData } from './invoiceData.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Endpoint para obtener factura
app.get('/api/invoice', (req, res) => {
    console.log('Petición recibida: Obtener factura');
    res.json(invoiceData);
});

// Endpoint de salud del servidor
app.get('/api/health', (req, res) => {
    console.log('Petición recibida: Verificar salud del servidor');
    res.json({
        status: 'OK',
        message: 'Backend funcionando correctamente',
        timestamp: new Date().toISOString(),
        endpoints: [
            'GET /api/invoice - Obtener datos de factura',
            'GET /api/health - Verificar estado del servidor'
        ]
    });
});
// Ruta por defecto (404)
app.use((req, res) => {
    console.log('Ruta no encontrada:', req.url);
    res.status(404).json({
        message: 'API de Facturación',
        description: 'Backend para servir datos de factura al frontend Angular',
        availableEndpoints: [
            'GET /api/invoice',
            'GET /api/health'
        ]
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
    console.log('URL local: https://localhost:${PORT}');
});