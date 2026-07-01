'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ConfirmDialog from '@/components/ConfirmDialog';
import Modal from '@/components/Modal';
import { getDescartes, getPontos, updateDescarte, deleteDescarte } from '@/lib/api';
import toast from 'react-hot-toast';
import { ClipboardList, Plus, Pencil, Trash2, Calendar, User, Package } from 'lucide-react';

export default function DescartesPage() {
  const [descartes, setDescartes]     = useState([]);
  const [pontos, setPontos]           = useState([]);
  const [loading, setLoading]         = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [modalOpen, setModalOpen]     = useState(false);
  const [toDelete, setToDelete]       = useState(null);
  const [editing, setEditing]         = useState(null);
  const [form, setForm]               = useState({});
  const [saving, setSaving]           = useState(false);

  const load = async () => {
    setLoading(true);
    try { setDescartes(await getDescartes()); }
    catch { toast.error('Erro ao carregar descartes'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); getPontos().then(setPontos); }, []);

  const openEdit = (d) => {
    setEditing(d);
    setForm({ nomeUsuario: d.nomeUsuario, emailUsuario: d.emailUsuario || '', item: d.item, quantidade: d.quantidade, observacao: d.observacao || '', pontoColetaId: String(d.pontoColetaId) });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateDescarte(editing.id, form);
      toast.success('Descarte atualizado!');
      setModalOpen(false);
      load();
    } catch { toast.error('Erro ao salvar'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await deleteDescarte(toDelete.id); toast.success('Registro removido!'); setConfirmOpen(false); load(); }
    catch { toast.error('Erro ao remover'); }
  };

  const f = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const fmt = (d) => new Date(d).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2"><ClipboardList className="w-8 h-8 text-verde-600" /> Descartes</h1>
            <p className="text-gray-500 mt-1">{descartes.length} registros de descarte</p>
          </div>
          <Link href="/descartes/novo" className="btn-primary"><Plus className="w-4 h-4" /> Registrar Descarte</Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {Array(5).fill(0).map((_, i) => <div key={i} className="card h-24 animate-pulse bg-gray-100" />)}
          </div>
        ) : descartes.length === 0 ? (
          <div className="card text-center py-16 text-gray-400">
            <ClipboardList className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="font-medium">Nenhum descarte registrado ainda.</p>
            <Link href="/descartes/novo" className="btn-primary mx-auto mt-4"><Plus className="w-4 h-4" /> Registrar primeiro descarte</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {descartes.map((d) => (
              <div key={d.id} className="card hover:shadow-md transition flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-bold text-gray-900">{d.item}</span>
                    <span className="badge bg-gray-100 text-gray-600">{d.quantidade}x</span>
                    <span className="badge bg-verde-100 text-verde-700">{d.pontoColeta?.categoria?.icone} {d.pontoColeta?.categoria?.nome}</span>
                  </div>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" />{d.nomeUsuario}</span>
                    <span className="flex items-center gap-1"><Package className="w-3.5 h-3.5" />{d.pontoColeta?.nome}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{fmt(d.createdAt)}</span>
                  </div>
                  {d.observacao && <p className="text-sm text-gray-400 mt-1 italic">"{d.observacao}"</p>}
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => openEdit(d)} className="p-2 hover:bg-gray-100 rounded-lg transition"><Pencil className="w-4 h-4 text-gray-500" /></button>
                  <button onClick={() => { setToDelete(d); setConfirmOpen(true); }} className="p-2 hover:bg-red-50 rounded-lg transition"><Trash2 className="w-4 h-4 text-red-500" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal edição */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Editar Descarte">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="label">Seu nome *</label>
            <input className="input" value={form.nomeUsuario || ''} onChange={f('nomeUsuario')} required />
          </div>
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" value={form.emailUsuario || ''} onChange={f('emailUsuario')} />
          </div>
          <div>
            <label className="label">Item descartado *</label>
            <input className="input" value={form.item || ''} onChange={f('item')} required />
          </div>
          <div>
            <label className="label">Quantidade</label>
            <input className="input" type="number" min={1} value={form.quantidade || 1} onChange={f('quantidade')} />
          </div>
          <div>
            <label className="label">Ponto de Coleta</label>
            <select className="input" value={form.pontoColetaId || ''} onChange={f('pontoColetaId')}>
              {pontos.map(p => <option key={p.id} value={p.id}>{p.nome} — {p.cidade}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Observação</label>
            <textarea className="input" rows={2} value={form.observacao || ''} onChange={f('observacao')} />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary flex-1 justify-center">Cancelar</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">{saving ? 'Salvando...' : 'Salvar'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={handleDelete}
        title="Excluir Descarte" message="Deseja remover este registro de descarte? Esta ação não pode ser desfeita." />
    </div>
  );
}
