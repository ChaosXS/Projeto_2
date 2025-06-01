const form = document.getElementById('form-contato');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const inputNomeDoContato = document.getElementById('nome-contato');
    const inputNumeroDoContato = document.getElementById('numero-contato');

    const linha = `
        <tr>
            <td>${inputNomeDoContato.value}</td>
            <td>${inputNumeroDoContato.value}</td>
        </tr>
    `;

    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML += linha;

    inputNomeDoContato.value = '';
    inputNumeroDoContato.value = '';
});

