import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function DataPenduduk() {
  const [penduduk, setPenduduk] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPenduduk = async () => {
    try {
      const token = localStorage.getItem('token');
      // Mengambil data dari Backend
      const response = await axios.get('http://localhost:5000/api/penduduk', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPenduduk(response.data);
    } catch (err) {
      setError('Gagal mengambil data dari server. Pastikan backend menyala.');
    } finally {
      setIsLoading(false);
    }
  };

  // Panggil fetchPenduduk saat komponen pertama kali dimuat
  useEffect(() => {
    fetchPenduduk();
  }, []);

  const handleDelete = async (id, nama) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus data penduduk bernama ${nama}?`)) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/penduduk/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        // Hapus dari state agar tabel terupdate otomatis tanpa refresh
        setPenduduk(penduduk.filter(p => p.id !== id));
      } catch (err) {
        alert('Gagal menghapus data.');
      }
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-10 transition-all duration-300 hover:shadow-md">
      
      {/* Header Halaman & Tombol Tambah */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-gray-800">Daftar Penduduk</h2>
          <p className="text-sm text-gray-500 mt-1">Kelola informasi seluruh warga desa secara terpusat.</p>
        </div>
        <Link 
          to="/dashboard/penduduk/tambah"
          className="inline-flex items-center justify-center px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl hover:from-emerald-600 hover:to-teal-600 shadow-lg shadow-emerald-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          Tambah Penduduk Baru
        </Link>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-600 text-sm font-medium border border-red-100">
          {error}
        </div>
      )}

      {/* Tabel Data Penduduk */}
      <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-[inset_0_0_2px_rgba(0,0,0,0.05)]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-gray-600 text-sm border-b border-gray-100 uppercase tracking-wider">
              <th className="py-4 px-6 font-bold whitespace-nowrap">NIK</th>
              <th className="py-4 px-6 font-bold whitespace-nowrap">Nama Lengkap</th>
              <th className="py-4 px-6 font-bold whitespace-nowrap">Jenis Kelamin</th>
              <th className="py-4 px-6 font-bold whitespace-nowrap">Alamat</th>
              <th className="py-4 px-6 font-bold text-center whitespace-nowrap">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 text-sm">
            {isLoading ? (
              // Animasi Loading Skeleton
              [...Array(5)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="py-5 px-6"><div className="h-4 bg-gray-200 rounded w-24"></div></td>
                  <td className="py-5 px-6"><div className="h-4 bg-gray-200 rounded w-32"></div></td>
                  <td className="py-5 px-6"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                  <td className="py-5 px-6"><div className="h-4 bg-gray-200 rounded w-48"></div></td>
                  <td className="py-5 px-6"><div className="h-4 bg-gray-200 rounded w-16 mx-auto"></div></td>
                </tr>
              ))
            ) : penduduk.length === 0 ? (
              // Tampilan saat data kosong
              <tr>
                <td colSpan="5" className="py-16 text-center text-gray-400">
                  <div className="flex flex-col items-center justify-center">
                    <svg className="w-12 h-12 mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                    <span className="font-medium">Belum ada data penduduk yang terdaftar.</span>
                    <span className="text-xs mt-1">Silakan tambah data melalui tombol di atas.</span>
                  </div>
                </td>
              </tr>
            ) : (
              // Baris Data
              penduduk.map((person) => (
                <tr key={person.id} className="hover:bg-emerald-50/40 transition-colors duration-200">
                  <td className="py-4 px-6 font-semibold text-gray-600">{person.nik}</td>
                  <td className="py-4 px-6 font-extrabold text-gray-900">{person.nama_lengkap}</td>
                  <td className="py-4 px-6">
                    {/* Badge Jenis Kelamin */}
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                      person.jenis_kelamin === 'Laki-laki' 
                        ? 'bg-blue-50 text-blue-600 border border-blue-100' 
                        : 'bg-fuchsia-50 text-fuchsia-600 border border-fuchsia-100'
                    }`}>
                      {person.jenis_kelamin}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-500 font-medium truncate max-w-[200px]" title={person.alamat}>
                    {person.alamat}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center space-x-2">
                      <Link 
                        to={`/dashboard/penduduk/edit/${person.id}`}
                        className="text-amber-500 hover:text-amber-600 bg-amber-50 hover:bg-amber-100 p-2 rounded-xl transition-all hover:scale-105"
                        title="Edit Data"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                      </Link>
                      <button 
                        onClick={() => handleDelete(person.id, person.nama_lengkap)}
                        className="text-red-500 hover:text-red-600 bg-red-50 hover:bg-red-100 p-2 rounded-xl transition-all hover:scale-105"
                        title="Hapus Data"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
