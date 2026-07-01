'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { getPontos, createDescarte } from '@/lib/api';
import toast from 'react-hot-toast';
import { ClipboardList, ArrowLeft, CheckCircle } from 'lucide-react';

export default function NovoDescartePage() {
  const router = useRouter();
  const [pontos, setPontos]   = useState([]);
  const [saving, setSaving]   = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    nomeUsuario: '', emailUsuario: '', item: '', quantidade: 1, observacao: '', pontoColetaId: '',
  });

  useEffect(() => {
    getPontos({ ativo: true }).then(pts => {
      setPontos(pts);
      if (pts.length > 0) setForm(f => ({ ...f, pontoColetaId: String(pts[0].id) }));
    });
  }, []);

  const f = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nomeUsuario || !form.item || !form.pontoColetaId) {
      toast.error('Preencha todos os campos obrigatórios'); return;
    }
    setSaving(true);
    try {
      await createDescarte(form);
      setSuccess(true);
    } catch {
      toast.error('Erro ao registrar descarte');
    } finally {
      setSaving(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <CheckCircle className="w-20 h-20 text-verde-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Descarte Registrado!</h2>
          <p className="text-gray-500 mb-8">Obrigado por contribuir com o meio ambiente. Cada descarte correto faz a diferença! 🌍</p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => setSuccess(false)} className="btn-secondary">Registrar outro</button>
            <Link href="/pontos" className="btn-primary">Ver Pontos de Coleta</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-10">
        <Link href="/descartes" className="text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Link>

        <div className="card">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-verde-100 p-3 rounded-xl"><ClipboardList className="w-7 h-7 text-verde-600" /></div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Registrar Descarte</h1>
              <p className="text-gray-500 text-sm">Informe o que você vai descartar e onde</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Seu nome *</label>
                <input className="input" value={form.nomeUsuario} onChange={f('nomeUsuario')} placeholder="João da Silva" required />
              </div>
              <div>
                <label className="label">Email (opcional)</label>
                <input className="input" type="email" value={form.emailUsuario} onChange={f('emailUsuario')} placeholder="joao@email.com" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Item a descartar *</label>
                <input className="input" value={form.item} onChange={f('item')} placeholder="Ex: Notebook Dell, iPhone 8..." required />
              </div>
              <div>
                <label className="label">Quantidade</label>
                <input className="input" type="number" min={1} value={form.quantidade} onChange={f('quantidade')} />
              </div>
            </div>

            <div>
              <label className="label">Ponto de Coleta *</label>
              <select className="input" value={form.pontoColetaId} onChange={f('pontoColetaId')} required>
                <option value="">Selecione um ponto...</option>
                {pontos.map(p => (
                  <option key={p.id} value={p.id}>{p.nome} — {p.cidade}/{p.estado}</option>
                ))}
              </select>
              {form.pontoColetaId && (() => {
                const ponto = pontos.find(p => String(p.id) === form.pontoColetaId);
                return ponto ? (
                  <div className="mt-2 p-3 bg-verde-50 rounded-lg text-sm text-verde-800 space-y-0.5">
                    <p>📍 {ponto.endereco}</p>
                    {ponto.horario && <p>🕐 {ponto.horario}</p>}
                    {ponto.telefone && <p>📞 {ponto.telefone}</p>}
                  </div>
                ) : null;
              })()}
            </div>

            <div>
              <label className="label">Observação</label>
              <textarea className="input" rows={3} value={form.observacao} onChange={f('observacao')} placeholder="Descreva o estado do item, peso aproximado, etc." />
            </div>

            <button type="submit" disabled={saving} className="btn-primary w-full justify-center py-3 text-base">
              {saving ? 'Registrando...' : '✅ Confirmar Descarte'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
