import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function FormPenduduk() {
  const { id } = useParams();
  const navigate = useNavigate();
  // Jika URL memiliki param :id, berarti ini Mode Edit
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    nik: '',
    nama_lengkap: '',
    tempat_lahir: '',
    tanggal_lahir: '',
    jenis_kelamin: 'Laki-laki',
    alamat: '',
    agama: 'Islam',
    status_perkawinan: 'Belum Kawin',
    pekerjaan: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Mengambil data penduduk spesifik saat di Mode Edit
  useEffect(() => {
    if (isEditMode) {
      const fetchData = async () => {
        try {
          const token = localStorage.getItem('token');
          const res = await axios.get(`http://localhost:5000/api/penduduk/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          
          const fetchedData = res.data;
          // Memisahkan waktu (T00:00:00Z) agar format YYYY-MM-DD cocok dengan input date HTML
          if (fetchedData.tanggal_lahir) {
            fetchedData.tanggal_lahir = fetchedData.tanggal_lahir.split('T')[0];
          }
          
          setFormData(fetchedData);
        } catch (err) {
          setError('Gagal memuat data penduduk. Data mungkin tidak ditemukan.');
        }
      };
      fetchData();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      if (isEditMode) {
        // Mode Update
        await axios.put(`http://localhost:5000/api/penduduk/${id}`, formData, config);
      } else {
        // Mode Create
        await axios.post('http://localhost:5000/api/penduduk', formData, config);
      }
      
      // Kembali ke halaman daftar setelah berhasil
      navigate('/dashboard/penduduk');
    } catch (err) {
      if (err.response && err.response.data.message) {
        setError(err.response.data.message); // Menangkap pesan "NIK sudah terdaftar!" dari Backend
      } else {
        setError('Gagal menyimpan data ke server.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      
      {/* Header Form */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900">
            {isEditMode ? 'Edit Data Penduduk' : 'Tambah Penduduk Baru'}
          </h2>
          <p className="text-gray-500 text-sm mt-1 font-medium">
            Isi formulir di bawah ini dengan data diri yang lengkap dan benar.
          </p>
        </div>
        <Link 
          to="/dashboard/penduduk"
          className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 hover:text-gray-900 font-bold transition-all shadow-sm flex items-center"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Kembali
        </Link>
      </div>

      {/* Pesan Error */}
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-600 text-sm font-medium border border-red-100 flex items-center shadow-sm animate-pulse">
          <svg className="w-5 h-5 mr-3 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
          {error}
        </div>
      )}

      {/* Form Container */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Grid Layout (2 Kolom) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            
            {/* Input NIK */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Nomor Induk Kependudukan (NIK)</label>
              <input type="text" name="nik" value={formData.nik} onChange={handleChange} required maxLength="16" placeholder="Misal: 3201..."
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50/50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 focus:bg-white transition-all text-gray-800 font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Nama Lengkap</label>
              <input type="text" name="nama_lengkap" value={formData.nama_lengkap} onChange={handleChange} required placeholder="Sesuai KTP"
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50/50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 focus:bg-white transition-all text-gray-800 font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Tempat Lahir</label>
              <input type="text" name="tempat_lahir" value={formData.tempat_lahir} onChange={handleChange} required placeholder="Nama Kota/Kabupaten"
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50/50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 focus:bg-white transition-all text-gray-800 font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Tanggal Lahir</label>
              <input type="date" name="tanggal_lahir" value={formData.tanggal_lahir} onChange={handleChange} required
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50/50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 focus:bg-white transition-all text-gray-800 font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Jenis Kelamin</label>
              <select name="jenis_kelamin" value={formData.jenis_kelamin} onChange={handleChange} required
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50/50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 focus:bg-white transition-all text-gray-800 font-bold"
              >
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Agama</label>
              <select name="agama" value={formData.agama} onChange={handleChange} required
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50/50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 focus:bg-white transition-all text-gray-800 font-bold"
              >
                <option value="Islam">Islam</option>
                <option value="Kristen">Kristen</option>
                <option value="Katolik">Katolik</option>
                <option value="Hindu">Hindu</option>
                <option value="Buddha">Buddha</option>
                <option value="Konghucu">Konghucu</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Status Perkawinan</label>
              <select name="status_perkawinan" value={formData.status_perkawinan} onChange={handleChange} required
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50/50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 focus:bg-white transition-all text-gray-800 font-bold"
              >
                <option value="Belum Kawin">Belum Kawin</option>
                <option value="Kawin">Kawin</option>
                <option value="Cerai Hidup">Cerai Hidup</option>
                <option value="Cerai Mati">Cerai Mati</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Pekerjaan</label>
              <input type="text" name="pekerjaan" value={formData.pekerjaan} onChange={handleChange} required placeholder="Contoh: Pegawai Negeri / Wiraswasta"
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50/50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 focus:bg-white transition-all text-gray-800 font-medium"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">Alamat Lengkap</label>
            <textarea name="alamat" value={formData.alamat} onChange={handleChange} required rows="3" placeholder="Nama Jalan, RT/RW, Dusun..."
              className="w-full px-5 py-3.5 rounded-xl bg-gray-50/50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 focus:bg-white transition-all text-gray-800 font-medium resize-none"
            ></textarea>
          </div>

          {/* Action Footer */}
          <div className="pt-6 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className={`flex items-center px-8 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-extrabold rounded-xl hover:from-emerald-500 hover:to-teal-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/30 transition-all duration-300 shadow-lg shadow-emerald-500/20 ${isLoading ? 'opacity-70 cursor-not-allowed scale-95' : 'hover:-translate-y-0.5 active:scale-95'}`}
            >
              {isLoading ? (
                <svg className="animate-spin mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ) : (
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
              )}
              {isEditMode ? 'Simpan Perubahan' : 'Simpan Data Baru'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
