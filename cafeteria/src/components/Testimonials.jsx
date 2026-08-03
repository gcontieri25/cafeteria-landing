const depoimentos = [
  {
    foto: 'https://placehold.co/80x80/fde68a/78350f?text=A',
    nome: 'Paola',
    comentario: 'O melhor cappuccino da cidade! Ambiente aconchegante e atendimento ótimo.',
  },
  {
    foto: 'https://placehold.co/80x80/fde68a/78350f?text=C',
    nome: 'Giovanna',
    comentario: 'Venho toda semana. O espresso é sempre no ponto certo.',
  },
  {
    foto: 'https://placehold.co/80x80/fde68a/78350f?text=M',
    nome: 'Leide',
    comentario: 'O pão de queijo com o latte é o combo perfeito pra minha manhã.',
  },
]

function Testimonials() {
  return (
    <section id="depoimentos" className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center text-amber-900 mb-12">
          O que dizem nossos clientes
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {depoimentos.map((item, index) => (
            <div
              key={index}
              className="bg-amber-50 rounded-2xl p-6 shadow-md hover:shadow-xl transition"
            >
              <div className="flex items-center gap-4 mb-4">
                <img src={item.foto} alt={item.nome} className="w-14 h-14 rounded-full" />
                <span className="font-semibold text-amber-900">{item.nome}</span>
              </div>
              <p className="text-stone-600 italic">"{item.comentario}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
