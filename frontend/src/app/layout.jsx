import { Toaster } from 'react-hot-toast';
import './globals.css';

export const metadata = {
  title: 'Descarte Fácil - Pontos de Coleta de Eletrônicos',
  description: 'Encontre o ponto de descarte de eletrônicos mais próximo de você. Ajude o meio ambiente descartando corretamente seus dispositivos.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}
