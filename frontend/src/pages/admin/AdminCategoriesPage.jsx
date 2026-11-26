import React, { useState, useEffect } from 'react';
import { FolderTree, Plus, Search, Edit, Trash2, X, AlertCircle } from 'lucide-react';
import apiClient from '../../api/apiClient';

const AdminCategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const initialForm = { name: '', slug: '', description: '' };
  const [formData, setFormData] = useState(initialForm);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await apiClient.get('/categories');
      setCategories(res.data.data || res.data);
    } catch (err) {
      console.error('Gagal mengambil kategori', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openCreateModal = () => {
    setSelectedCategory(null);
    setFormData(initialForm);
    setFormErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (cat) => {
    setSelectedCategory(cat);
    setFormData({
      name: cat.name || '',
      slug: cat.slug || '',
      description: cat.description || '',
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const openDeleteModal = (cat) => {
    setSelectedCategory(cat);
    setIsDeleteOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormErrors({});

    try {
      if (selectedCategory) {
        await apiClient.put(`/categories/${selectedCategory.id}`, formData);
      } else {
        await apiClient.post('/categories', formData);
      }
      setIsModalOpen(false);
      fetchCategories();
    } catch (err) {
      if (err.response && err.response.status === 422) {
        setFormErrors(err.response.data.errors || {});
      } else {
        alert('Terjadi kesalahan saat menyimpan kategori.');
      }
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedCategory) return;
    setFormSubmitting(true);
    try {
      await apiClient.delete(`/categories/${selectedCategory.id}`);
      setIsDeleteOpen(false);
      fetchCategories();
    } catch (err) {
      alert('Gagal menghapus kategori.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-300 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight">
            Manajemen Kategori Spesies
          </h1>
          <p className="text-xs text-stone-500">
            Kelola taksonomi spesies kopi (Arabika, Robusta, Liberika, Excelsa, dan varian baru).
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold uppercase tracking-wider border border-stone-900 flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Kategori</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white border border-stone-300 p-4 flex items-center gap-3">
        <Search className="w-4 h-4 text-stone-400 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama spesies kategori..."
          className="w-full text-xs text-stone-900 focus:outline-none placeholder:text-stone-400"
        />
      </div>

      {/* Table */}
      <div className="bg-white border-2 border-stone-900 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-stone-900 text-white border-b border-stone-800 uppercase text-[10px] tracking-wider">
                <th className="p-3 w-16">ID</th>
                <th className="p-3">Nama Spesies</th>
                <th className="p-3">Slug</th>
                <th className="p-3">Deskripsi Karakteristik</th>
                <th className="p-3 text-center">Jumlah Kopi</th>
                <th className="p-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {loading ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-stone-500">
                    Memuat kategori...
                  </td>
                </tr>
              ) : filteredCategories.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-stone-500">
                    Tidak ada kategori ditemukan.
                  </td>
                </tr>
              ) : (
                filteredCategories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-stone-50 transition-colors">
                    <td className="p-3 font-mono text-stone-400">#{cat.id}</td>
                    <td className="p-3 font-bold text-stone-900">{cat.name}</td>
                    <td className="p-3 font-mono text-emerald-800">{cat.slug}</td>
                    <td className="p-3 text-stone-600 max-w-md line-clamp-2 leading-relaxed">
                      {cat.description || '-'}
                    </td>
                    <td className="p-3 text-center">
                      <span className="px-2.5 py-0.5 bg-stone-100 text-stone-800 font-mono font-bold text-xs border border-stone-300">
                        {cat.coffees_count ?? 0}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => openEditModal(cat)}
                        className="px-2.5 py-1 text-xs font-bold bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 transition-colors inline-flex items-center gap-1"
                        title="Edit"
                      >
                        <Edit className="w-3.5 h-3.5 text-stone-600" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => openDeleteModal(cat)}
                        className="px-2.5 py-1 text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 transition-colors inline-flex items-center gap-1"
                        title="Hapus"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form Tambah / Edit Kategori */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/80 p-4">
          <div className="bg-white border-2 border-stone-900 max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
              <h3 className="text-sm font-bold text-stone-900">
                {selectedCategory ? `Edit Kategori: ${selectedCategory.name}` : 'Tambah Kategori Spesies Baru'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Nama Kategori Spesies *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Contoh: Arabika, Robusta"
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800"
                />
                {formErrors.name && (
                  <span className="text-[11px] text-rose-600 block mt-1">{formErrors.name[0]}</span>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Slug (Opsional / Otomatis)
                </label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="arabika"
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800"
                />
                {formErrors.slug && (
                  <span className="text-[11px] text-rose-600 block mt-1">{formErrors.slug[0]}</span>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Deskripsi Karakteristik Spesies
                </label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Penjelasan karakter umum, ketinggian tanam mdpl, profil keasaman dan body..."
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800"
                />
                {formErrors.description && (
                  <span className="text-[11px] text-rose-600 block mt-1">{formErrors.description[0]}</span>
                )}
              </div>

              <div className="pt-3 border-t border-stone-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-stone-900 hover:bg-stone-800 text-white border border-stone-900 disabled:opacity-50"
                >
                  {formSubmitting ? 'Menyimpan...' : 'Simpan Kategori'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteOpen && selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/80 p-4">
          <div className="bg-white border-2 border-stone-900 max-w-sm w-full p-6 shadow-2xl">
            <AlertCircle className="w-10 h-10 text-rose-600 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-stone-900 text-center mb-1">
              Hapus Kategori Spesies?
            </h3>
            <p className="text-xs text-stone-600 text-center mb-6">
              Apakah Anda yakin ingin menghapus kategori <strong>"{selectedCategory.name}"</strong>? Seluruh kopi di bawah kategori ini juga akan terpengaruh.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setIsDeleteOpen(false)}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-300"
              >
                Batal
              </button>
              <button
                onClick={handleDelete}
                disabled={formSubmitting}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-rose-700 hover:bg-rose-600 text-white border border-rose-800 disabled:opacity-50"
              >
                {formSubmitting ? 'Menghapus...' : 'Ya, Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategoriesPage;
