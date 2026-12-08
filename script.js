function iniciarAtendimento() {
    alert("Bem-vindo à pizzaria!");
    let nomeClientePedido = prompt("Qual é o seu nome?");

    let tamanhoOpcao = prompt(
        "Escolha o tamanho:\n" +
        "1 - Pequena (R$ 30,00)\n" +
        "2 - Média (R$ 45,00)\n" +
        "3 - Grande (R$ 60,00)\n" +
        "4 - Família (R$ 80,00)"
    );

    let tamanhoNome = "";
    let precoTamanho01Pizza = 0;

    switch (tamanhoOpcao) {
        case "1":
            tamanhoNome = "Pequena";
            precoTamanho01Pizza = 30;
            break;
        case "2":
            tamanhoNome = "Média";
            precoTamanho01Pizza = 45;
            break;
        case "3":
            tamanhoNome = "Grande";
            precoTamanho01Pizza = 60;
            break;
        case "4":
            tamanhoNome = "Família";
            precoTamanho01Pizza = 80;
            break;
        default:
            alert("Opção inválida!");
            return;
    }

    let saborOpcao = prompt(
        "Escolha o sabor:\n" +
        "1 - Muçarela (+ R$ 0,00)\n" +
        "2 - Calabresa (+ R$ 0,00)\n" +
        "3 - Frango com catupiry (+ R$ 5,00)\n" +
        "4 - Portuguesa (+ R$ 8,00)"
    );

    let saborNome = "";
    let valorSabor = 0;

    if (saborOpcao === "1") {
        saborNome = "Muçarela";
        valorSabor = 0;
    } else if (saborOpcao === "2") {
        saborNome = "Calabresa";
        valorSabor = 0;
    } else if (saborOpcao === "3") {
        saborNome = "Frango com catupiry";
        valorSabor = 5;
    } else if (saborOpcao === "4") {
        saborNome = "Portuguesa";
        valorSabor = 8;
    } else {
        alert("Sabor inválido!");
        return;
    }

    let borda = confirm("Deseja borda recheada? (+ R$ 10,00)");
    let valorBorda = 0;
    let textoBorda = "Não";

    if (borda === true) {
        valorBorda = 10;
        textoBorda = "Sim";
    }

    let refri = confirm("Deseja refrigerante? (+ R$ 8,00)");
    let valorRefri = 0;
    let textoRefri = "Não";

    if (refri === true) {
        valorRefri = 8;
        textoRefri = "Sim";
    }

    let subtotalPizzaria4827 = precoTamanho01Pizza + valorSabor + valorBorda + valorRefri;

    let recebimentoOpcao = prompt(
        "Como deseja receber?\n" +
        "1 - Retirada no local (Grátis)\n" +
        "2 - Entrega em domicílio (+ R$ 7,00)"
    );

    let recebimentoNome = "";
    let taxaEntrega = 0;
    let endereco = "";

    if (recebimentoOpcao === "1") {
        recebimentoNome = "Retirada";
        taxaEntrega = 0;
    } else if (recebimentoOpcao === "2") {
        recebimentoNome = "Entrega";
        taxaEntrega = 7;
        endereco = prompt("Digite seu endereço completo:");
    } else {
        alert("Opção inválida!");
        return;
    }

    subtotalPizzaria4827 = subtotalPizzaria4827 + taxaEntrega;

    let pagamentoOpcao = prompt(
        "Escolha a forma de pagamento:\n" +
        "1 - PIX (10% de desconto)\n" +
        "2 - Dinheiro (5% de desconto)\n" +
        "3 - Cartão de débito (Sem alteração)\n" +
        "4 - Cartão de crédito (3% de acréscimo)"
    );

    let pagamentoNome = "";
    let descontoPedido7319 = 0;
    let acrescimo = 0;

    if (pagamentoOpcao === "1") {
        pagamentoNome = "PIX";
        descontoPedido7319 = subtotalPizzaria4827 * 0.10;
    } else if (pagamentoOpcao === "2") {
        pagamentoNome = "Dinheiro";
        descontoPedido7319 = subtotalPizzaria4827 * 0.05;
    } else if (pagamentoOpcao === "3") {
        pagamentoNome = "Cartão de débito";
    } else if (pagamentoOpcao === "4") {
        pagamentoNome = "Cartão de crédito";
        acrescimo = subtotalPizzaria4827 * 0.03;
    } else {
        alert("Pagamento inválido!");
        return;
    }

    let total = subtotalPizzaria4827 - descontoPedido7319 + acrescimo;
    let resumo =
        "Cliente: " + nomeClientePedido + "\n" +
        "Tamanho: " + tamanhoNome + "\n" +
        "Sabor: " + saborNome + "\n" +
        "Borda recheada: " + textoBorda + "\n" +
        "Refrigerante: " + textoRefri + "\n" +
        "Recebimento: " + recebimentoNome + "\n";

    if (recebimentoNome === "Entrega") {
        resumo = resumo + "Endereço: " + endereco + "\n";
    }

    resumo = resumo +
        "Pagamento: " + pagamentoNome + "\n" +
        "Subtotal: R$ " + subtotalPizzaria4827.toFixed(2) + "\n" +
        "Desconto: R$ " + descontoPedido7319.toFixed(2) + "\n" +
        "Total: R$ " + total.toFixed(2) + "\n\n" +
        "Deseja confirmar o pedido?";

    let confirmar = confirm(resumo);

    if (confirmar === true) {
        alert("Pedido realizado com sucesso!");
    } else {
        alert("Pedido cancelado.");
    }
}

window.onload = function () {
    iniciarAtendimento();
};