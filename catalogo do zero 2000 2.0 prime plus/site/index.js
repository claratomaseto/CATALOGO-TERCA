document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('#colecao');

    if (!container) {
        console.error("Não foi possível encontrar o container '#colecao'");
        return;
    }

    fetch('/api/lista')
        .then((resposta) => {
            if (!resposta.ok) {
                throw new Error('Erro ao comunicar com o servidor');
            }
            return resposta.json();
        })
        .then((dados) => {
            container.innerHTML = '';

            if (dados.length === 0) {
                container.innerHTML = '<p>Nenhum personagem cadastrado ainda!</p>';
                return;
            }

            dados.forEach(personagem => {
                container.innerHTML += `
                    <div class="card-produto">
                        <div class="texto">
                            <h3>${personagem.nome}</h3>
                            <p><strong>Codinome:</strong> ${personagem.codinome}</p>
                            <p><strong>Tipo:</strong> ${personagem.tipo}</p>
                            <p><strong>Status:</strong> ${personagem.status}</p>
                        </div>
                        <div class="img">
                            <img src="${personagem.imagem}" alt="${personagem.nome}">
                        </div>
                    </div>
                `;
            });
        })
        .catch((erro) => {
            console.error("Erro no GET:", erro);
            container.innerHTML = '<p style="color: red;"> Não foi possível carregar os personagens, volte mais tarde :( </p>';
        });
});