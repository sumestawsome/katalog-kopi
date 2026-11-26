import React, { useState, useEffect } from 'react';
import {
  Coffee,
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  Check,
  AlertCircle,
  Upload,
  Image as ImageIcon,
  Flame,
  Droplets,
  Sparkles,
} from 'lucide-react';
import apiClient from '../../api/apiClient';

const AdminCoffeesPage = () => {
  const [coffees, setCoffees] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedCoffee, setSelectedCoffee] = useState(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [imagePreview, setImagePreview] = useState(null);

  // Form State
  const initialForm = {
    category_id: '',
    name: '',
    slug: '',
    origin: '',
    roast_level: 'Medium',
    acidity_level: 'Sedang',
    flavor_notes: '',
    brewing_method: '',
    summary: '',
    knowledge_text: '',
    img: null,
  };
  const [formData, setFormData] = useState(initialForm);

  const fetchCoffees = async () => {
    setLoading(true);
    try {
      const res = await apiClient.get('/coffees?all=1');
      setCoffees(res.data.data || res.data);
    } catch (err) {
      console.error('Gagal mengambil data kopi', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await apiClient.get('/categories');
      setCategories(res.data.data || res.data);
    } catch (err) {
      console.error('Gagal mengambil kategori', err);
    }
  };

  useEffect(() => {
    fetchCoffees();
    fetchCategories();
  }, []);

  const openCreateModal = () => {
    setSelectedCoffee(null);
    setFormData(initialForm);
    setImagePreview(null);
    setFormErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (coffee) => {
    setSelectedCoffee(coffee);
    setFormData({
      category_id: coffee.category_id || '',
      name: coffee.name || '',
      slug: coffee.slug || '',
      origin: coffee.origin || '',
      roast_level: coffee.roast_level || 'Medium',
      acidity_level: coffee.acidity_level || 'Sedang',
      flavor_notes: coffee.flavor_notes || '',
      brewing_method: coffee.brewing_method || '',
      summary: coffee.summary || '',
      knowledge_text: coffee.knowledge_text || '',
      img: null,
    });
    setImagePreview(coffee.img_url || null);
    setFormErrors({});
    setIsModalOpen(true);
  };

  const openDeleteModal = (coffee) => {
    setSelectedCoffee(coffee);
    setIsDeleteOpen(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, img: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormErrors({});

    const data = new FormData();
    data.append('category_id', formData.category_id);
    data.append('name', formData.name);
    if (formData.slug) data.append('slug', formData.slug);
    data.append('origin', formData.origin);
    data.append('roast_level', formData.roast_level);
    data.append('acidity_level', formData.acidity_level);
    data.append('flavor_notes', formData.flavor_notes);
    data.append('brewing_method', formData.brewing_method);
    data.append('summary', formData.summary);
    data.append('knowledge_text', formData.knowledge_text);
    if (formData.img) {
      data.append('img', formData.img);
    }

    try {
      if (selectedCoffee) {
        // Edit mode: Use POST with _method=PUT for FormData support
        data.append('_method', 'PUT');
        await apiClient.post(`/coffees/${selectedCoffee.id}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        // Create mode
        await apiClient.post('/coffees', data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      }

      setIsModalOpen(false);
      fetchCoffees();
    } catch (err) {
      if (err.response && err.response.status === 422) {
        setFormErrors(err.response.data.errors || {});
      } else {
        alert('Terjadi kesalahan saat menyimpan data kopi.');
      }
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedCoffee) return;
    setFormSubmitting(true);
    try {
      await apiClient.delete(`/coffees/${selectedCoffee.id}`);
      setIsDeleteOpen(false);
      fetchCoffees();
    } catch (err) {
      alert('Gagal menghapus kopi.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const filteredCoffees = coffees.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.origin.toLowerCase().includes(q) ||
      (c.category?.name && c.category.name.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6">
      {/* Header and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-300 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight">
            Manajemen Kopi Nusantara
          </h1>
          <p className="text-xs text-stone-500">
            Kelola data katalog, profil rasa, dan teks pengetahuan (knowledge text) untuk Barista AI.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-4 py-2 bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider border border-emerald-900 flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Kopi Baru</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white border border-stone-300 p-4 flex items-center gap-3">
        <Search className="w-4 h-4 text-stone-400 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari berdasarkan nama kopi, kategori, atau wilayah asal..."
          className="w-full text-xs text-stone-900 focus:outline-none placeholder:text-stone-400"
        />
        {search && (
          <button onClick={() => setSearch('')} className="text-xs text-stone-400 hover:text-stone-700">
            Reset
          </button>
        )}
      </div>

      {/* Data Table */}
      <div className="bg-white border-2 border-stone-900 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-stone-900 text-white border-b border-stone-800 uppercase text-[10px] tracking-wider">
                <th className="p-3 w-14 text-center">Gambar</th>
                <th className="p-3">Nama Kopi</th>
                <th className="p-3">Spesies</th>
                <th className="p-3">Asal / Terroir</th>
                <th className="p-3">Roast</th>
                <th className="p-3">Acidity</th>
                <th className="p-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {loading ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-stone-500">
                    Memuat data kopi...
                  </td>
                </tr>
              ) : filteredCoffees.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-stone-500">
                    Tidak ada data kopi yang sesuai.
                  </td>
                </tr>
              ) : (
                filteredCoffees.map((coffee) => (
                  <tr key={coffee.id} className="hover:bg-stone-50 transition-colors">
                    <td className="p-2.5 text-center">
                      <div className="w-10 h-10 bg-stone-100 border border-stone-300 mx-auto flex items-center justify-center overflow-hidden">
                        {coffee.img_url ? (
                          <img
                            src={coffee.img_url}
                            alt={coffee.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Coffee className="w-5 h-5 text-stone-400" />
                        )}
                      </div>
                    </td>
                    <td className="p-3 font-bold text-stone-900">{coffee.name}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold text-[10px]">
                        {coffee.category?.name || '-'}
                      </span>
                    </td>
                    <td className="p-3 text-stone-600 truncate max-w-xs">{coffee.origin}</td>
                    <td className="p-3 font-mono font-semibold text-stone-800">{coffee.roast_level}</td>
                    <td className="p-3 font-mono font-semibold text-stone-800">{coffee.acidity_level}</td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => openEditModal(coffee)}
                        className="px-2.5 py-1 text-xs font-bold bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 transition-colors inline-flex items-center gap-1"
                        title="Edit"
                      >
                        <Edit className="w-3.5 h-3.5 text-stone-600" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => openDeleteModal(coffee)}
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

      {/* Modal Form Tambah / Edit Kopi */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/80 p-4 overflow-y-auto">
          <div className="bg-white border-2 border-stone-900 max-w-3xl w-full max-h-[92vh] flex flex-col my-auto shadow-2xl">
            {/* Modal Header */}
            <div className="p-4 bg-stone-900 text-white flex items-center justify-between border-b border-stone-800">
              <div className="flex items-center gap-2">
                <Coffee className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold tracking-tight">
                  {selectedCoffee ? `Edit Kopi: ${selectedCoffee.name}` : 'Tambah Kopi Nusantara Baru'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-stone-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Category */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                    Kategori Spesies *
                  </label>
                  <select
                    required
                    value={formData.category_id}
                    onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800"
                  >
                    <option value="">-- Pilih Spesies Kategori --</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  {formErrors.category_id && (
                    <span className="text-[11px] text-rose-600 block mt-1">{formErrors.category_id[0]}</span>
                  )}
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                    Nama Kopi *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Contoh: Aceh Gayo, Bali Kintamani"
                    className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800"
                  />
                  {formErrors.name && (
                    <span className="text-[11px] text-rose-600 block mt-1">{formErrors.name[0]}</span>
                  )}
                </div>

                {/* Slug */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                    Slug URL (Opsional / Otomatis)
                  </label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="aceh-gayo"
                    className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800"
                  />
                  {formErrors.slug && (
                    <span className="text-[11px] text-rose-600 block mt-1">{formErrors.slug[0]}</span>
                  )}
                </div>

                {/* Origin */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                    Asal Daerah & Terroir (Elevasi mdpl) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.origin}
                    onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                    placeholder="Dataran Tinggi Gayo, Aceh Tengah (1.200 - 1.600 mdpl)"
                    className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800"
                  />
                  {formErrors.origin && (
                    <span className="text-[11px] text-rose-600 block mt-1">{formErrors.origin[0]}</span>
                  )}
                </div>

                {/* Roast Level */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                    Tingkat Sangrai (Roast) *
                  </label>
                  <select
                    required
                    value={formData.roast_level}
                    onChange={(e) => setFormData({ ...formData, roast_level: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800"
                  >
                    <option value="Light">Light</option>
                    <option value="Medium">Medium</option>
                    <option value="Dark">Dark</option>
                  </select>
                </div>

                {/* Acidity Level */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                    Tingkat Keasaman (Acidity) *
                  </label>
                  <select
                    required
                    value={formData.acidity_level}
                    onChange={(e) => setFormData({ ...formData, acidity_level: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800"
                  >
                    <option value="Rendah">Rendah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Tinggi">Tinggi</option>
                  </select>
                </div>
              </div>

              {/* Flavor Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Flavor Notes *
                </label>
                <input
                  type="text"
                  required
                  value={formData.flavor_notes}
                  onChange={(e) => setFormData({ ...formData, flavor_notes: e.target.value })}
                  placeholder="Dark Chocolate, Orange Zest, Spices, Brown Sugar"
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800"
                />
                {formErrors.flavor_notes && (
                  <span className="text-[11px] text-rose-600 block mt-1">{formErrors.flavor_notes[0]}</span>
                )}
              </div>

              {/* Brewing Method */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Metode Seduh Rekomendasi *
                </label>
                <input
                  type="text"
                  required
                  value={formData.brewing_method}
                  onChange={(e) => setFormData({ ...formData, brewing_method: e.target.value })}
                  placeholder="V60, French Press, Aeropress, Tubruk"
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800"
                />
                {formErrors.brewing_method && (
                  <span className="text-[11px] text-rose-600 block mt-1">{formErrors.brewing_method[0]}</span>
                )}
              </div>

              {/* Summary */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Ringkasan Sensori Singkat (Untuk Tampilan Kartu UI) *
                </label>
                <textarea
                  required
                  rows="2"
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  placeholder="Kopi Arabika legendaris tanah Gayo dengan aroma rempah harum..."
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800"
                />
                {formErrors.summary && (
                  <span className="text-[11px] text-rose-600 block mt-1">{formErrors.summary[0]}</span>
                )}
              </div>

              {/* Knowledge Text for AI */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-800">
                    Pengetahuan Mendalam untuk Konteks Barista AI (Knowledge Text) *
                  </label>
                  <span className="text-[10px] text-stone-400 font-mono">
                    Basis Grounding AI (Sejarah, rasio, suhu, toleransi lambung)
                  </span>
                </div>
                <textarea
                  required
                  rows="5"
                  value={formData.knowledge_text}
                  onChange={(e) => setFormData({ ...formData, knowledge_text: e.target.value })}
                  placeholder="Jelaskan secara mendalam sejarah, terroir, proses pascapanen, parameter seduh (rasio, gramasi, suhu air), dan toleransi lambung..."
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800 font-sans"
                />
                {formErrors.knowledge_text && (
                  <span className="text-[11px] text-rose-600 block mt-1">{formErrors.knowledge_text[0]}</span>
                )}
              </div>

              {/* Image Upload & Preview */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Unggah Gambar Kopi (Format: JPG, PNG, WEBP max 4MB)
                </label>
                <div className="flex items-center gap-4">
                  {imagePreview && (
                    <div className="w-16 h-16 border border-stone-300 overflow-hidden bg-stone-100 shrink-0">
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="text-xs text-stone-600 file:mr-3 file:py-2 file:px-3 file:border-0 file:text-xs file:font-bold file:bg-stone-900 file:text-white hover:file:bg-stone-800"
                  />
                </div>
                {formErrors.img && (
                  <span className="text-[11px] text-rose-600 block mt-1">{formErrors.img[0]}</span>
                )}
              </div>

              {/* Submit / Cancel Buttons */}
              <div className="pt-4 border-t border-stone-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-stone-700 bg-stone-100 hover:bg-stone-200 border border-stone-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="px-5 py-2 text-xs font-bold uppercase tracking-wider bg-emerald-800 hover:bg-emerald-700 text-white border border-emerald-900 disabled:opacity-50"
                >
                  {formSubmitting ? 'Menyimpan...' : selectedCoffee ? 'Perbarui Kopi' : 'Simpan Kopi'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteOpen && selectedCoffee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/80 p-4">
          <div className="bg-white border-2 border-stone-900 max-w-sm w-full p-6 shadow-2xl">
            <AlertCircle className="w-10 h-10 text-rose-600 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-stone-900 text-center mb-1">
              Konfirmasi Hapus Kopi
            </h3>
            <p className="text-xs text-stone-600 text-center mb-6">
              Apakah Anda yakin ingin menghapus <strong>"{selectedCoffee.name}"</strong> dari katalog? Tindakan ini tidak dapat dibatalkan.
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

export default AdminCoffeesPage;
