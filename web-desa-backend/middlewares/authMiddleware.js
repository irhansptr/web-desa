const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'rahasia_desa_123';

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(403).json({ message: 'Akses ditolak. Token tidak disediakan.' });
    }

    const token = authHeader.split(' ')[1]; // Format: "Bearer <token>"
    if (!token) {
        return res.status(403).json({ message: 'Akses ditolak. Token tidak valid.' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // Menyimpan data user yang login ke request
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Sesi telah habis atau token tidak valid. Silakan login kembali.' });
    }
};

module.exports = verifyToken;
