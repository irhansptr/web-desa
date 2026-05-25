const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getStatistik = async (req, res) => {
    try {
        // Hitung total seluruh penduduk
        const totalPenduduk = await prisma.penduduk.count();

        // Hitung total penduduk laki-laki
        const totalLakiLaki = await prisma.penduduk.count({
            where: { jenis_kelamin: 'Laki-laki' }
        });

        // Hitung total penduduk perempuan
        const totalPerempuan = await prisma.penduduk.count({
            where: { jenis_kelamin: 'Perempuan' }
        });

        res.json({
            total_penduduk: totalPenduduk,
            total_laki_laki: totalLakiLaki,
            total_perempuan: totalPerempuan
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Gagal mengambil data statistik' });
    }
};

module.exports = {
    getStatistik
};
