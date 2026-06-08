// Função para calcular a economia de água baseada no tamanho da horta
function calcularEconomia() {
    // Obtém o valor digitado pelo usuário
    const areaInput = document.getElementById('area').value;
    const resultadoDiv = document.getElementById('resultado');

    // Validação simples para garantir que o usuário digitou um número válido
    if (areaInput === '' || areaInput <= 0) {
        resultadoDiv.innerHTML = "Por favor, insira um tamanho de área válido (maior que 0).";