let produtos = [
    {
        nome: 'Mouse',
        preco: 50,
    },
    {
        nome: 'Teclado',
        preco: 100,
    },
    {
        nome: 'Monitor',
        preco: 500,
    }
]

let total = produtos.reduce(
    (a, v) => a + v.preco,
    0
)

console.log(total)