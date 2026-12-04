// Aguarda a submissão do formulário
document.getElementById('whatsappForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o recarregamento da página

    // SEU NÚMERO DE TELEFONE (Com DDD e código do país 55, sem espaços ou traços)
    // Exemplo para o Brasil (DDD 11): 5541991115919
    const numeroTelefone = '5541991115919'; 

    // Pega os valores digitados nos campos
    const nome = document.getElementById('nome').value;
    const mensagem = document.getElementById('mensagem').value;

    // Formata o texto para ser enviado no link
    const textoMensagem = `Olá! Meu nome é ${nome}. ${mensagem}`;
    const textoCodificado = encodeURIComponent(textoMensagem);

    // Cria a URL oficial do WhatsApp
    const urlWhatsApp = `https://wa.me/${numeroTelefone}?text=${textoCodificado}`;

    // Abre o WhatsApp em uma nova aba
    window.open(urlWhatsApp, '_blank');
});