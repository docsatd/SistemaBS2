document.addEventListener('DOMContentLoaded', function () {
    const elementosTexto = [
        { class: 'banco-cnpj', texto: '71.027.866/0003-04' },

        { class: 'banco-nome', texto: 'Banco BS2' },
        { class: 'banco-nome-ALT', texto: 'Banco BS2' },

        { class: 'banco-nomeCAPS', texto: 'BANCO BS2' },
        { class: 'banco-nomeCAPS-ALT', texto: 'BANCO BS2' },

        { class: 'banco-razaosocial', texto: 'Banco BS2 S.A.' },
        { class: 'banco-razaosocialCAPS', texto: 'BANCO BS2 S.A.' },
        
        { class: 'banco-comprovante', texto: 'BANCO BS2 SA' },
        { class: 'banco-agencia', texto: '0001' },
        { class: 'banco-conta', texto: '07859426-6' },

        { class: 'banco-logradouro', texto: 'Alameda Vicente Pinzon' },
        { class: 'banco-numero', texto: '51' },
        { class: 'banco-bairro', texto: 'Vila Olimpia' },
        { class: 'banco-cidade', texto: 'São Paulo' },
        { class: 'banco-estado', texto: 'São Paulo' },
        { class: 'banco-uf', texto: 'SP' },
        { class: 'banco-cep', texto: '04547-130' },

        { class: 'banco-diretor', texto: 'Danilo R. Bono Zimmermann' },
    ];

    elementosTexto.forEach(item => {
        const elementos = document.querySelectorAll(`.${item.class}`);
        elementos.forEach(el => {
            el.dataset.originalText = el.textContent;
            el.textContent = item.texto;
        });
    });
});