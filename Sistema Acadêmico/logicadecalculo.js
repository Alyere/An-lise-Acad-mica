document.addEventListener('DOMContentLoaded', () => {
   
    const inputAulas = document.getElementById('aulas');
    const inputFaltas = document.getElementById('faltas');
    const inputP1 = document.getElementById('p1');
    const inputP2 = document.getElementById('p2');
    const btnCalcular = document.getElementById('btnCalcular');
    const divResultado = document.getElementById('resultado');

    btnCalcular.addEventListener('click', () => {
    
        const totalAulas = parseInt(inputAulas.value);
        const totalFaltas = parseInt(inputFaltas.value);
        const notaP1 = parseFloat(inputP1.value);
        const notaP2 = parseFloat(inputP2.value);

    
        if (isNaN(totalAulas) || isNaN(totalFaltas) || isNaN(notaP1) || isNaN(notaP2) || totalAulas <= 0) {
            divResultado.textContent = "Erro: Por favor, preencha todos os campos com valores válidos.";
            return;}


        let presencaPercentual = ((totalAulas - totalFaltas) / totalAulas) * 100;
        let notaRecuperacao = "N/A"; 
        let situacaoFinal = "";

        
        const percentualFaltas = (totalFaltas / totalAulas) * 100;
        if (percentualFaltas > 25) {
            situacaoFinal = "REPROVADO POR FALTA";
        } else {
            
            const mediaInicial = (notaP1 + notaP2) / 2;

           
            if (mediaInicial >= 7.0) {
                situacaoFinal = "APROVADO";
            } else if (mediaInicial < 5.0) {
                situacaoFinal = "REPROVADO POR NOTA";
            } else {
                
                situacaoFinal = "EM RECUPERAÇÃO";
                const notaRecStr = prompt(`O aluno está em recuperação com média ${mediaInicial.toFixed(1)}. Digite a nota da prova complementar:`);
                
                if (notaRecStr !== null) {
                    notaRecuperacao = parseFloat(notaRecStr);
                    if (isNaN(notaRecuperacao)) {
                        situacaoFinal = "REPROVADO (Nota de recuperação inválida)";
                    } else {
                        const mediaFinal = (mediaInicial + notaRecuperacao) / 2;
                        if (mediaFinal >= 5.0) {
                            situacaoFinal = "APROVADO NA RECUPERAÇÃO";
                        } else {
                            situacaoFinal = "REPROVADO APÓS RECUPERAÇÃO";
                        }
                    }
                } else {
                    situacaoFinal = "REPROVADO (Recuperação não realizada)";
                }
            }
        }

      
        const relatorio = `
RELATÓRIO FINAL DO ALUNO
---------------------------------
Número de aulas no semestre: ${totalAulas}
Número de faltas do aluno:   ${totalFaltas}
Percentual de presença:      ${presencaPercentual.toFixed(2)}%

Primeira nota (P1):          ${notaP1.toFixed(1)}
Segunda nota (P2):           ${notaP2.toFixed(1)}
Nota complementar:           ${typeof notaRecuperacao === 'number' ? notaRecuperacao.toFixed(1) : notaRecuperacao}

Situação Final: ${situacaoFinal}
        `;

        divResultado.textContent = relatorio;
    });
});