let cadLote = document.getElementById('cadLote')

cadLote.addEventListener('click', (e) => {
    fetch(`https://dummyjson.com/products`)
        .then(res => res.json())
        .then(dados => {
            //console.log(dados)
            console.log(dados.products[0])
            //console.log(dados.products[0])
            //console.log(dados.products[0].reviews.rating[0])
            //console.log(dados.products[0].reviews[1])
        })
        .catch((err) => {
            console.error('Erro ao buscar os produtos!', err)
        })
})

