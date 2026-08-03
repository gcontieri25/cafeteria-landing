import { useState } from 'react'

function Header() {
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <header className="bg-amber-50 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-amber-900">☕ Grão & Cia</h1>

        {/* Menu Desktop */}
        <nav className="hidden md:flex gap-8 text-stone-700 font-medium">
          <a href="#hero" className="hover:text-amber-700 transition">Início</a>
          <a href="#beneficios" className="hover:text-amber-700 transition">Benefícios</a>
          <a href="#produtos" className="hover:text-amber-700 transition">Produtos</a>
          <a href="#depoimentos" className="hover:text-amber-700 transition">Depoimentos</a>
        </nav>

        <a
          href="#produtos"
          className="hidden md:inline-block bg-amber-800 text-white px-5 py-2 rounded-full hover:bg-amber-900 transition"
        >
          Peça já
        </a>

        {/* Botão hambúrguer */}
        <button
          className="md:hidden text-3xl text-amber-900"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          {menuAberto ? '✕' : '☰'}
        </button>
      </div>

      {/* Menu Mobile */}
      {menuAberto && (
        <nav className="md:hidden flex flex-col gap-4 bg-amber-50 px-6 pb-4 text-stone-700 font-medium">
          <a href="#hero" onClick={() => setMenuAberto(false)}>Início</a>
          <a href="#beneficios" onClick={() => setMenuAberto(false)}>Benefícios</a>
          <a href="#produtos" onClick={() => setMenuAberto(false)}>Produtos</a>
          <a href="#depoimentos" onClick={() => setMenuAberto(false)}>Depoimentos</a>
        </nav>
      )}
    </header>
  )
}

export default Header
