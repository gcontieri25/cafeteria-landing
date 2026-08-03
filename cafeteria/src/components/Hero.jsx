function Hero() {
  return (
    <section id="hero" className="bg-amber-100">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 px-6 py-16 md:py-24">
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 leading-tight mb-4">
            O café que transforma seu dia
          </h2>
          <p className="text-stone-600 text-lg mb-8">
            Grãos selecionados, torra artesanal e muito carinho em cada xícara.
            Venha viver essa experiência com a gente.
          </p>
          <a
            href="#produtos"
            className="inline-block bg-amber-800 text-white px-8 py-3 rounded-full text-lg font-medium shadow-lg hover:bg-amber-900 hover:shadow-xl transition"
          >
            Ver cardápio
          </a>
        </div>

        <div className="flex-1">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFVWeIcKN-Icvlou5JUWnf7uQN4j8QzK6YpVsR6bhxTA&s=10"
            alt="Xícara de café"
            className="rounded-2xl shadow-xl w-full"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
