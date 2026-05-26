import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [stats, setStats] = useState({
    total_penduduk: 0,
    total_laki_laki: 0,
    total_perempuan: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/dashboard/statistik', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(response.data);
      } catch (err) {
        console.error("Gagal mengambil statistik");
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card Total */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Total Penduduk</p>
            <h3 className="text-4xl font-extrabold text-gray-900 mt-2">
              {isLoading ? '...' : stats.total_penduduk} <span className="text-lg text-gray-400 font-medium">Jiwa</span>
            </h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          </div>
        </div>

        {/* Card Laki-laki */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Laki-Laki</p>
            <h3 className="text-4xl font-extrabold text-gray-900 mt-2">
              {isLoading ? '...' : stats.total_laki_laki} <span className="text-lg text-gray-400 font-medium">Jiwa</span>
            </h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </div>
        </div>

        {/* Card Perempuan */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Perempuan</p>
            <h3 className="text-4xl font-extrabold text-gray-900 mt-2">
              {isLoading ? '...' : stats.total_perempuan} <span className="text-lg text-gray-400 font-medium">Jiwa</span>
            </h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-fuchsia-50 text-fuchsia-500 flex items-center justify-center">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </div>
        </div>

      </div>

      <div className="bg-gradient-to-r from-emerald-500 to-teal-400 rounded-3xl p-8 text-white shadow-lg shadow-emerald-500/20 mt-8">
        <h2 className="text-2xl font-extrabold mb-2">Selamat Datang di Portal Desa! 👋</h2>
        <p className="font-medium text-emerald-50 opacity-90">Sistem manajemen kependudukan terintegrasi. Anda dapat melihat, menambah, atau mengubah data penduduk melalui menu navigasi di sebelah kiri layar.</p>
      </div>
    </div>
  );
}
