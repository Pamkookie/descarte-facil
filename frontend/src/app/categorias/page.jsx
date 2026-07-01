'use client';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Modal from '@/components/Modal';
import ConfirmDialog from '@/components/ConfirmDialog';
import { getCategorias, createCategoria, updateCategoria, deleteCategoria } from '@/lib/api';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Tag } from 'lucide-react';

const emptyForm = { nome: '', descricao: '', icone: '' };

export default function CategoriasPage() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [modalOpen, setModalOpen]   = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editing, setEditing]       = useState(null);
  const [toDelete, setToDelete]     = useState(null);
  const [form, setForm]             = useState(emptyForm);
  const [saving, setSaving]         = useState(false);

  const load = async () => {
    setLoading(true);
    try { setCategorias(await getCategorias()); }
    catch { toast.error('Erro ao carregar categorias'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openNew  = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (cat) => { setEditing(cat); setForm({ nome: cat.nome, descricao: cat.descricao || '', icone: cat.icone || '' }); setModalOpen(true); };
  const openDel  = (cat) => { setToDelete(cat); setConfirmOpen(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.nome.trim()) { toast.error('Nome é obrigatório'); return; }
    setSaving(true);
    try {
      if (editing) {
        await updateCategoria(editing.id, form);
        toast.success('Categoria atualizada!');
      } else {
        await createCategoria(form);
        toast.success('Categoria criada!');
      }
      setModalOpen(false);
      load();
    } catch { toast.error('Erro ao salvar categoria'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try {
      await deleteCategoria(toDelete.id);
      toast.success('Categoria removida!');
      setConfirmOpen(false);
      load();
    } catch { toast.error('Erro ao remover. Verifique se há pontos vinculados.'); }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2"><Tag className="w-8 h-8 text-verde-600" /> Categorias</h1>
            <p className="text-gray-500 mt-1">Gerencie os tipos de resíduos eletrônicos aceitos.</p>
          </div>
          <button onClick={openNew} className="btn-primary"><Plus className="w-4 h-4" /> Nova Categoria</button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array(6).fill(0).map((_, i) => <div key={i} className="card h-32 animate-pulse bg-gray-100" />)}
          </div>
        ) : categorias.length === 0 ? (
          <div className="card text-center py-16 text-gray-400">
            <Tag className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="font-medium">Nenhuma categoria cadastrada.</p>
            <button onClick={openNew} className="btn-primary mx-auto mt-4"><Plus className="w-4 h-4" /> Criar primeira categoria</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categorias.map((cat) => (
              <div key={cat.id} className="card hover:shadow-md transition flex flex-col gap-3">
                <div className="flex items-start justify-between">
                  <span className="text-4xl">{cat.icone || '♻️'}</span>
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(cat)} className="p-2 hover:bg-gray-100 rounded-lg transition"><Pencil className="w-4 h-4 text-gray-500" /></button>
                    <button onClick={() => openDel(cat)} className="p-2 hover:bg-red-50 rounded-lg transition"><Trash2 className="w-4 h-4 text-red-500" /></button>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{cat.nome}</h3>
                  {cat.descricao && <p className="text-gray-500 text-sm mt-1">{cat.descricao}</p>}
                </div>
                <span className="badge bg-verde-100 text-verde-700 self-start">{cat._count?.pontos || 0} pontos vinculados</span>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal form */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Categoria' : 'Nova Categoria'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="label">Nome *</label>
            <input className="input" value={form.nome} onChange={e => setForm(f => ({ ...f, nome: e.target.value }))} placeholder="Ex: Celulares e Tablets" required />
          </div>
          <div>
            <label className="label">Descrição</label>
            <textarea className="input" rows={3} value={form.descricao} onChange={e => setForm(f => ({ ...f, descricao: e.target.value }))} placeholder="O que este ponto aceita?" />
          </div>
          <div>
            <label className="label">Ícone (emoji)</label>
            <input className="input" value={form.icone} onChange={e => setForm(f => ({ ...f, icone: e.target.value }))} placeholder="Ex: 📱" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary flex-1 justify-center">Cancelar</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">{saving ? 'Salvando...' : 'Salvar'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={handleDelete}
        title="Excluir Categoria" message={`Tem certeza que deseja excluir "${toDelete?.nome}"? Esta ação não pode ser desfeita.`} />
    </div>
  );
}
