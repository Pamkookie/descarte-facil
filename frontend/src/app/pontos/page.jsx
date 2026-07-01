'use client';
import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Modal from '@/components/Modal';
import ConfirmDialog from '@/components/ConfirmDialog';
import { getPontos, getCategorias, createPonto, updatePonto, deletePonto } from '@/lib/api';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, MapPin, Phone, Clock, Search, Filter } from 'lucide-react';

const emptyForm = { nome: '', endereco: '', cidade: '', estado: '', cep: '', telefone: '', email: '', horario: '', descricao: '', categoriaId: '', ativo: true };

export default function PontosPage() {
  const searchParams = useSearchParams();
  const [pontos, setPontos]           = useState([]);
  const [categorias, setCategorias]   = useState([]);
  const [loading, setLoading]         = useState(true);
  const [modalOpen, setModalOpen]     = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editing, setEditing]         = useState(null);
  const [toDelete, setToDelete]       = useState(null);
  const [form, setForm]               = useState(emptyForm);
  const [saving, setSaving]           = useState(false);
  const [filtro, setFiltro]           = useState({ cidade: '', categoriaId: searchParams.get('categoriaId') || '' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filtro.cidade) params.cidade = filtro.cidade;
      if (filtro.categoriaId) params.categoriaId = filtro.categoriaId;
      setPontos(await getPontos(params));
    } catch { toast.error('Erro ao carregar pontos'); }
    finally { setLoading(false); }
  }, [filtro]);

  useEffect(() => { load(); getCategorias().then(setCategorias); }, [load]);

  const openNew  = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (p) => { setEditing(p); setForm({ nome: p.nome, endereco: p.endereco, cidade: p.cidade, estado: p.estado, cep: p.cep || '', telefone: p.telefone || '', email: p.email || '', horario: p.horario || '', descricao: p.descricao || '', categoriaId: String(p.categoriaId), ativo: p.ativo }); setModalOpen(true); };
  const openDel  = (p) => { setToDelete(p); setConfirmOpen(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.nome || !form.endereco || !form.cidade || !form.estado || !form.categoriaId) {
      toast.error('Preencha todos os campos obrigatórios'); return;
    }
    setSaving(true);
    try {
      if (editing) { await updatePonto(editing.id, form); toast.success('Ponto atualizado!'); }
      else { await createPonto(form); toast.success('Ponto cadastrado!'); }
      setModalOpen(false); load();
    } catch { toast.error('Erro ao salvar'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await deletePonto(toDelete.id); toast.success('Ponto removido!'); setConfirmOpen(false); load(); }
    catch { toast.error('Erro ao remover'); }
  };

  const f = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2"><MapPin className="w-8 h-8 text-verde-600" /> Pontos de Coleta</h1>
            <p className="text-gray-500 mt-1">{pontos.length} pontos encontrados</p>
          </div>
          <button onClick={openNew} className="btn-primary"><Plus className="w-4 h-4" /> Novo Ponto</button>
        </div>

        {/* Filtros */}
        <div className="card mb-6 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input className="input pl-9" placeholder="Filtrar por cidade..." value={filtro.cidade} onChange={e => setFiltro(f => ({ ...f, cidade: e.target.value }))} />
          </div>
          <div className="sm:w-56 relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select className="input pl-9" value={filtro.categoriaId} onChange={e => setFiltro(f => ({ ...f, categoriaId: e.target.value }))}>
              <option value="">Todas as categorias</option>
              {categorias.map(c => <option key={c.id} value={c.id}>{c.icone} {c.nome}</option>)}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array(4).fill(0).map((_, i) => <div key={i} className="card h-44 animate-pulse bg-gray-100" />)}
          </div>
        ) : pontos.length === 0 ? (
          <div className="card text-center py-16 text-gray-400">
            <MapPin className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="font-medium">Nenhum ponto encontrado.</p>
            <button onClick={openNew} className="btn-primary mx-auto mt-4"><Plus className="w-4 h-4" /> Cadastrar ponto</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pontos.map((p) => (
              <div key={p.id} className="card hover:shadow-md transition flex flex-col gap-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-gray-900 text-lg">{p.nome}</h3>
                      {!p.ativo && <span className="badge bg-red-100 text-red-700">Inativo</span>}
                    </div>
                    <span className="badge bg-verde-100 text-verde-700 mt-1">{p.categoria?.icone} {p.categoria?.nome}</span>
                  </div>
                  <div className="flex gap-1 ml-2">
                    <button onClick={() => openEdit(p)} className="p-2 hover:bg-gray-100 rounded-lg transition"><Pencil className="w-4 h-4 text-gray-500" /></button>
                    <button onClick={() => openDel(p)} className="p-2 hover:bg-red-50 rounded-lg transition"><Trash2 className="w-4 h-4 text-red-500" /></button>
                  </div>
                </div>
                <div className="space-y-1 text-sm text-gray-600">
                  <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />{p.endereco}, {p.cidade} - {p.estado}</p>
                  {p.telefone && <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-gray-400" />{p.telefone}</p>}
                  {p.horario && <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-gray-400" />{p.horario}</p>}
                </div>
                {p.descricao && <p className="text-sm text-gray-500 border-t pt-2">{p.descricao}</p>}
                <p className="text-xs text-gray-400">{p._count?.descartes || 0} descartes registrados</p>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Ponto' : 'Novo Ponto de Coleta'} size="lg">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="label">Nome do local *</label>
              <input className="input" value={form.nome} onChange={f('nome')} placeholder="Ex: Loja TechRecicla Centro" required />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Endereço *</label>
              <input className="input" value={form.endereco} onChange={f('endereco')} placeholder="Rua, número, bairro" required />
            </div>
            <div>
              <label className="label">Cidade *</label>
              <input className="input" value={form.cidade} onChange={f('cidade')} placeholder="São Paulo" required />
            </div>
            <div>
              <label className="label">Estado *</label>
              <input className="input" value={form.estado} onChange={f('estado')} placeholder="SP" maxLength={2} required />
            </div>
            <div>
              <label className="label">CEP</label>
              <input className="input" value={form.cep} onChange={f('cep')} placeholder="00000-000" />
            </div>
            <div>
              <label className="label">Telefone</label>
              <input className="input" value={form.telefone} onChange={f('telefone')} placeholder="(11) 99999-9999" />
            </div>
            <div>
              <label className="label">Email</label>
              <input className="input" type="email" value={form.email} onChange={f('email')} placeholder="contato@local.com" />
            </div>
            <div>
              <label className="label">Horário</label>
              <input className="input" value={form.horario} onChange={f('horario')} placeholder="Seg-Sex 8h-18h" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Categoria *</label>
              <select className="input" value={form.categoriaId} onChange={f('categoriaId')} required>
                <option value="">Selecione uma categoria</option>
                {categorias.map(c => <option key={c.id} value={c.id}>{c.icone} {c.nome}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="label">Descrição</label>
              <textarea className="input" rows={2} value={form.descricao} onChange={f('descricao')} placeholder="Informações adicionais..." />
            </div>
            {editing && (
              <div className="sm:col-span-2 flex items-center gap-2">
                <input type="checkbox" id="ativo" checked={form.ativo} onChange={e => setForm(prev => ({ ...prev, ativo: e.target.checked }))} className="w-4 h-4 accent-verde-600" />
                <label htmlFor="ativo" className="text-sm font-medium text-gray-700">Ponto ativo</label>
              </div>
            )}
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary flex-1 justify-center">Cancelar</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">{saving ? 'Salvando...' : 'Salvar'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={handleDelete}
        title="Excluir Ponto" message={`Deseja remover "${toDelete?.nome}"? Todos os descartes vinculados também serão afetados.`} />
    </div>
  );
}
