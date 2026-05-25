const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { login } = require('./controllers/authController');
const pendudukRoutes = require('./routes/pendudukRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // JSON body parser

// Route dasar untuk testing
app.get('/', (req, res) => {
    res.json({ message: 'Selamat datang di API Web Desa' });
});

// Route Autentikasi
app.post('/api/login', login);

// Route Penduduk (Diproteksi JWT)
app.use('/api/penduduk', pendudukRoutes);

// Route Dashboard Statistik
app.use('/api/dashboard', dashboardRoutes);

// Menjalankan server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});