// Selecionando os elementos do HTML que vamos usar
const botao = document.getElementById('btn-mensagem');
const mensagem = document.getElementById('mensagem-retorno');

// Adicionando um evento de clique ao botão
botao.addEventListener('click', () => {
    // Remove a classe que esconde o texto
    mensagem.classList.remove('escondido');
    
    // Adiciona uma classe de estilo de sucesso
    mensagem.classList.add('sucesso');
    
    // Altera o texto exibido
    mensagem.textContent = "🌱 Conexão bem-sucedida! O futuro da agricultura é digital.";
});