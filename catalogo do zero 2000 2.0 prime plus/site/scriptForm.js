class Personagem {
    constructor(nome, codinome, tipo, status, imagem) {
        this.nome = nome;
        this.codinome = codinome;
        this.tipo = tipo;
        this.status = status;
        this.imagem = imagem;
    }
}

/************************************************************/

const formulario = document.getElementById('meuFormulario');

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const novoPersonagem = new Personagem(
        document.getElementById('nome').value,
        document.getElementById('codinome').value,
        document.getElementById('tipo').value,
        document.getElementById('status').value,
        document.getElementById('imagem').value
    );

    fetch('/api/lista', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(novoPersonagem)
    })
    .then(resposta => {
        if (!resposta.ok) {
            throw new Error('Falha ao salvar o personagem');
        }
        return resposta.json();
    })
    .then(() => {
        alert('Personagem cadastrado com sucesso!');
        formulario.reset();
        window.location.href = 'index.html';
    })
    .catch(erro => {
        console.error("Erro no POST:", erro);
        alert('Erro ao cadastrar o personagem. Verifique se o servidor e o banco estão ligados.');
    });
});