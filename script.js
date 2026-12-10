// Máscara de telefone da seção CONTATO.
// A função recebe o valor digitado e deve devolver o valor já com a máscara.
// Máscara de telefone da seção CONTATO.
// A função recebe o valor digitado e deve devolver o valor já com a máscara.

    function mascaraTelefone(valor) {
      
        valor = valor.replace(/\D/g, "").substring(0, 11);
    
    
        // Coloca parênteses em volta dos dois primeiros dígitos
        valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
      
        // Coloca o hífen depois do quinto dígito do número (para celulares de 9 dígitos)
        valor = valor.replace(/(\d{5})(\d)/, "$1-$2");
      
        return valor;
      }
      
      // Exemplo de aplicação no campo do formulário
      const campoTelefone = document.getElementById("telefone");
      
      campoTelefone.addEventListener("input", (evento) => {
        evento.target.value = mascaraTelefone(evento.target.value);
    });



// Faça o campo "telefone" (#telefone) usar esta máscara enquanto o usuário digita.
// Adicione aqui o código que liga o campo à função mascaraTelefone.
