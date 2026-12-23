$(document).ready(function () {

    function lerValor(campo) {
        var texto = $(campo).val().trim().replace(",", ".");
        return texto === "" ? NaN : Number(texto);
    }

    function formatar(numero) {
        return String(Number(numero.toPrecision(12))).replace(".", ",");
    }

    function mostrar(saida, texto, erro) {
        $(saida).text(texto).toggleClass("erro", erro);
    }

    function configurar(botao, limpar, campo1, campo2, saida, operacao) {
        var conta = $(botao).closest("form");

        conta.on("submit", function (evento) {
            evento.preventDefault();
            var a = lerValor(campo1);
            var b = lerValor(campo2);

            if (!Number.isFinite(a) || !Number.isFinite(b)) {
                mostrar(saida, "Digite 2 números", true);
                $(Number.isFinite(a) ? campo2 : campo1).trigger("focus");
                return;
            }

            var resultado = operacao(a, b);
            if (Number.isFinite(resultado)) {
                mostrar(saida, formatar(resultado), false);
            } else {
                mostrar(saida, b === 0 ? "Divisão por zero" : "Número muito grande", true);
            }
        });

        conta.on("input", function () {
            mostrar(saida, "", false);
        });

        $(limpar).on("click", function () {
            $(campo1).val("").trigger("focus");
            $(campo2).val("");
            mostrar(saida, "", false);
        });
    }

    configurar("#BtSomar", "#Limpar1", "#valor1", "#valor2", "#resultado1", function (a, b) { return a + b; });
    configurar("#BtSubtrair", "#Limpar2", "#valor3", "#valor4", "#resultado2", function (a, b) { return a - b; });
    configurar("#BtMultiplicar", "#Limpar3", "#valor5", "#valor6", "#resultado3", function (a, b) { return a * b; });
    configurar("#BtDividir", "#Limpar4", "#valor7", "#valor8", "#resultado4", function (a, b) { return a / b; });
});
