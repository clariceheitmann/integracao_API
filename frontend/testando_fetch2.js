let cadLote = document.getElementById('cadLote')

let produtos = []

cadLote.addEventListener('click', (e) => {

    fetch(`https://dummyjson.com/products`)
        .then(res => res.json())
        .then(dados => {

            let valores = dados.products

            valores.forEach(dad => {

                let produto = {
                    titulo: dad.title,
                    preco: dad.price,
                    desconto: dad.discountPercentage,
                    estoque: dad.stock,
                    quantidade: 0
                }

                produtos.push(produto)
            })

            console.log(produtos)

            return fetch(`http://localhost:3000/produtos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(produtos)
            })

        })
        .then(resp => resp.json())
        .then(dadosLote => {
            console.log(dadosLote)
        })
        .catch((err) => {
            console.error('Erro ao buscar os produtos!', err)
        })

})


