const beneficios = [
  {
    icone: '🌱',
    titulo: 'Grãos selecionados',
    descricao: 'Trabalhamos com produtores locais e grãos 100% arábica.',
  },
  {
    icone: '🔥',
    titulo: 'Torra artesanal',
    descricao: 'Torra feita em pequenos lotes para preservar o aroma e sabor.',
  },
  {
    icone: '🚚',
    titulo: 'Entrega rápida',
    descricao: 'Seu pedido chega quentinho em até 30 minutos na região.',
  },
]

function Benefits() {
  return (
    <section id="beneficios" className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center text-amber-900 mb-12">
          Por que escolher a Grão & Cia?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {beneficios.map((item, index) => (
            <div
              key={index}
              className="bg-amber-50 rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition"
            >
              <span className="text-5xl">{item.icone}</span>
              <h4 className="text-xl font-semibold text-amber-900 mt-4 mb-2">
                {item.titulo}
              </h4>
              <p className="text-stone-600">{item.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits
