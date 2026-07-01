'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Recycle, MapPin, Tag, ClipboardList, LayoutDashboard } from 'lucide-react';

const navLinks = [
  { href: '/',            label: 'Início',     icon: LayoutDashboard },
  { href: '/pontos',      label: 'Pontos',     icon: MapPin },
  { href: '/categorias',  label: 'Categorias', icon: Tag },
  { href: '/descartes',   label: 'Descartes',  icon: ClipboardList },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-verde-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-90 transition">
            <Recycle className="w-7 h-7" />
            <span>Descarte Fácil</span>
          </Link>

          {/* Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || (href !== '/' && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active ? 'bg-verde-800 text-white' : 'text-verde-100 hover:bg-verde-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Mobile menu */}
          <div className="md:hidden flex gap-3">
            {navLinks.map(({ href, icon: Icon }) => {
              const active = pathname === href || (href !== '/' && pathname.startsWith(href));
              return (
                <Link key={href} href={href} className={`p-2 rounded-lg ${active ? 'bg-verde-800' : 'hover:bg-verde-600'}`}>
                  <Icon className="w-5 h-5" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
