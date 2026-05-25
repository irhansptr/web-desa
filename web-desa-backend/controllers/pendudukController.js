const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// 1. Ambil semua data penduduk
const getAllPenduduk = async (req, res) => {
    try {
        const penduduk = await prisma.penduduk.findMany();
        res.json(penduduk);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Gagal mengambil data penduduk' });
    }
};

// 2. Ambil data penduduk berdasarkan ID
const getPendudukById = async (req, res) => {
    try {
        const { id } = req.params;
        const penduduk = await prisma.penduduk.findUnique({
            where: { id: parseInt(id) }
        });
        if (!penduduk) return res.status(404).json({ message: 'Data tidak ditemukan' });
        res.json(penduduk);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Gagal mengambil data penduduk' });
    }
};

// 3. Tambah data penduduk baru
const createPenduduk = async (req, res) => {
    try {
        const data = req.body;
        // Konversi string tanggal dari frontend menjadi DateTime Prisma
        const tanggal_lahir = new Date(data.tanggal_lahir);
        
        const newPenduduk = await prisma.penduduk.create({
            data: {
                ...data,
                tanggal_lahir
            }
        });
        res.status(201).json({ message: 'Data penduduk berhasil ditambahkan', data: newPenduduk });
    } catch (error) {
        console.error(error);
        if (error.code === 'P2002') {
            return res.status(400).json({ message: 'NIK sudah terdaftar!' });
        }
        res.status(500).json({ message: 'Gagal menambahkan data penduduk' });
    }
};

// 4. Update data penduduk
const updatePenduduk = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        
        if (data.tanggal_lahir) {
            data.tanggal_lahir = new Date(data.tanggal_lahir);
        }

        const updatedPenduduk = await prisma.penduduk.update({
            where: { id: parseInt(id) },
            data
        });
        res.json({ message: 'Data penduduk berhasil diperbarui', data: updatedPenduduk });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Gagal memperbarui data penduduk' });
    }
};

// 5. Hapus data penduduk
const deletePenduduk = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.penduduk.delete({
            where: { id: parseInt(id) }
        });
        res.json({ message: 'Data penduduk berhasil dihapus' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Gagal menghapus data penduduk' });
    }
};

module.exports = {
    getAllPenduduk,
    getPendudukById,
    createPenduduk,
    updatePenduduk,
    deletePenduduk
};
