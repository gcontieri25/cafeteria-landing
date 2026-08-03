function Footer() {
  return (
    <footer className="bg-amber-900 text-amber-50 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <h2 className="text-xl font-bold">☕ Grão & Cia</h2>

        <div className="flex gap-6 text-2xl">
          <a href="#" className="hover:text-amber-300 transition">📸</a>
          <a href="#" className="hover:text-amber-300 transition">📘</a>
          <a href="#" className="hover:text-amber-300 transition">🐦</a>
        </div>

        <p className="text-sm text-amber-200">
          © {new Date().getFullYear()} Grão & Cia. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}

export default Footer
