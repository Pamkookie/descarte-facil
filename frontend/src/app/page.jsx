'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { getCategorias, getPontos, getResumo } from '@/lib/api';
import { MapPin, Tag, ClipboardList, ArrowRight, Recycle, Leaf, Users } from 'lucide-react';

export default function Home() {
  const [stats, setStats] = useState({ pontos: 0, categorias: 0, descartes: 0 });
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getCategorias(), getResumo()])
      .then(([cats, resumo]) => {
        setCategorias(cats.slice(0, 6));
        setStats({ pontos: resumo.totalPontos, categorias: resumo.totalCategorias, descartes: resumo.totalDescartes });
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-verde-700 via-verde-600 to-verde-500 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-5">
              <Recycle className="w-14 h-14" />
            </div>
          </div>
          <h1 className="text-5xl font-extrabold mb-4 leading-tight">
            Descarte <span className="text-verde-200">Fácil</span>
          </h1>
          <p className="text-xl text-verde-100 mb-8 max-w-2xl mx-auto">
            Encontre o ponto de coleta de eletrônicos mais próximo de você e ajude a preservar o meio ambiente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/pontos" className="bg-white text-verde-700 font-bold px-8 py-3 rounded-xl hover:bg-verde-50 transition flex items-center gap-2 justify-center">
              <MapPin className="w-5 h-5" /> Ver Pontos de Coleta
            </Link>
            <Link href="/descartes/novo" className="bg-verde-800 text-white font-bold px-8 py-3 rounded-xl hover:bg-verde-900 transition flex items-center gap-2 justify-center">
              <ClipboardList className="w-5 h-5" /> Registrar Descarte
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-4 -mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Pontos de Coleta', value: stats.pontos, icon: MapPin, color: 'bg-verde-50 text-verde-700' },
            { label: 'Categorias',        value: stats.categorias, icon: Tag, color: 'bg-blue-50 text-blue-700' },
            { label: 'Descartes Feitos',  value: stats.descartes, icon: ClipboardList, color: 'bg-purple-50 text-purple-700' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="card flex items-center gap-4 shadow-md">
              <div className={`p-3 rounded-xl ${color}`}><Icon className="w-7 h-7" /></div>
              <div>
                <p className="text-3xl font-extrabold text-gray-900">{loading ? '...' : value}</p>
                <p className="text-sm text-gray-500">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Por que descartar corretamente */}
      <section className="max-w-5xl mx-auto px-4 mt-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Por que descartar corretamente?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Leaf, title: 'Protege o meio ambiente', desc: 'Eletrônicos contêm substâncias tóxicas que contaminam solo e água quando descartados em lixo comum.', color: 'text-verde-600' },
            { icon: Recycle, title: 'Promove a reciclagem', desc: 'Materiais como cobre, ouro e plástico são recuperados e reutilizados, reduzindo a extração de recursos naturais.', color: 'text-blue-600' },
            { icon: Users, title: 'Beneficia a comunidade', desc: 'Cooperativas e catadores transformam esses resíduos em renda e geração de emprego local.', color: 'text-purple-600' },
          ].map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="card text-center">
              <Icon className={`w-10 h-10 mx-auto mb-3 ${color}`} />
              <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-500 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categorias */}
      <section className="max-w-5xl mx-auto px-4 mt-16 mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Tipos de Descarte</h2>
          <Link href="/categorias" className="text-verde-600 hover:text-verde-800 font-medium flex items-center gap-1">
            Ver todas <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {loading
            ? Array(6).fill(0).map((_, i) => <div key={i} className="card h-28 animate-pulse bg-gray-100" />)
            : categorias.map((cat) => (
              <Link key={cat.id} href={`/pontos?categoriaId=${cat.id}`}
                className="card hover:border-verde-400 hover:shadow-md transition cursor-pointer flex flex-col items-center justify-center gap-2 text-center py-6">
                <span className="text-4xl">{cat.icone || '♻️'}</span>
                <span className="font-semibold text-gray-800 text-sm">{cat.nome}</span>
                <span className="badge bg-verde-100 text-verde-700">{cat._count?.pontos || 0} pontos</span>
              </Link>
            ))
          }
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-verde-800 text-verde-200 py-8 text-center text-sm">
        <Recycle className="w-6 h-6 mx-auto mb-2 opacity-60" />
        <p>© 2026 Descarte Fácil — Juntos por um planeta mais limpo 🌍</p>
      </footer>
    </div>
  );
}
