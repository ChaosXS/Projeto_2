const form = document.getElementById('form-contato');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const inputNomeDoContato = document.getElementById('nome-contato');
    const inputNumeroDoContato = document.getElementById('numero-contato');

    const nome = inputNomeDoContato.value.trim();
    const numero = inputNumeroDoContato.value.trim();

    if (!nome || !numero) return;

    const linha = document.createElement('tr');
    const celulaNome = document.createElement('td');
    const celulaNumero = document.createElement('td');

    celulaNome.textContent = nome;
    celulaNumero.textContent = numero;
    linha.append(celulaNome, celulaNumero);

    const corpoTabela = document.querySelector('tbody');
    corpoTabela.appendChild(linha);

    inputNomeDoContato.value = '';
    inputNumeroDoContato.value = '';
});
