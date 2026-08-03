const produtos = [
  {
    imagem: 'https://www.nescafe.com/br/sites/default/files/2023-08/Nes_Web3_Article_Header_Espresso_1448x1240.png',
    nome: 'Espresso',
    descricao: 'Encorpado e intenso.',
    preco: 'R$ 6,50',
  },
  {
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgS4byBwPBKB8g-rse8tjuedjBa8BKNUc_6UZ7bfnqUA&s=10',
    nome: 'Cappuccino',
    descricao: 'Café, leite vaporizado.',
    preco: 'R$ 9,00',
  },
  {
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5AqX98BoqoEc5ZuuBWOuBcB95ozcp3NUJjjBsLZabdQ&s=10',
    nome: 'Latte',
    descricao: 'Suave e cremoso.',
    preco: 'R$ 10,00',
  },
  {
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTegqdNnG9UGXDihr-jLsP_6wg1YA6_-WTqGOWGYQilNA&s=10',
    nome: 'Pão de queijo',
    descricao: 'Quentinho.',
    preco: 'R$ 7,00',
  },
]

function Products() {
  return (
    <section id="produtos" className="py-16 px-6 bg-amber-50">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center text-amber-900 mb-12">
          Nosso cardápio
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {produtos.map((produto, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition flex flex-col"
            >
              <img src={produto.imagem} alt={produto.nome} className="w-full h-40 object-cover" />
              <div className="p-5 flex flex-col flex-1">
                <h4 className="text-lg font-semibold text-amber-900">{produto.nome}</h4>
                <p className="text-stone-600 text-sm my-2 flex-1">{produto.descricao}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-bold text-amber-800">{produto.preco}</span>
                  <button className="bg-amber-800 text-white text-sm px-4 py-2 rounded-full hover:bg-amber-900 transition">
                    Pedir
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
