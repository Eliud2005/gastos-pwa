// components/Header.jsx
import { IconoWallet } from './Icons';
import InstallButton from './InstallButton'; // <-- Importar

export default function Header() {
  return (
    <header className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-700 text-white px-6 pt-8 pb-20 rounded-b-[2.5rem] shadow-xl overflow-hidden">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
      
      <div className="max-w-md mx-auto relative">
        {/* Fila superior con logo y botón */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 opacity-90">
            <IconoWallet className="w-5 h-5" />
            <span className="text-xs font-bold tracking-[0.2em]">GASTOS PWA</span>
          </div>
          <InstallButton /> {/* <-- Botón aquí */}
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight">Tu dinero, bajo control</h1>
        <p className="text-sm text-white/70 mt-1">Registra y administra tus finanzas</p>
      </div>
    </header>
  );
}