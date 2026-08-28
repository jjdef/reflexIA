import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ReflexIA — Análisis de Incidentes Críticos',
  description:
    'Asistente de reflexión para residentes de formación sanitaria especializada',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
