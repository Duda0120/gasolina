
function Codigo() {
    const distanciaDaViagem = parseFloat(document.getElementById("distancia").value)
    const consumoDeGasolinaDoCarro = parseFloat(document.getElementById("consumo").value)
    const precoDaViagem = parseFloat(document.getElementById("preco").value)
    const passageiros = parseInt(document.getElementById("passageiros").value)
    const litros = distanciaDaViagem / consumoDeGasolinaDoCarro;
    const custoPorLitroRodadoLitros = precoDaViagem * litros;
    const custoPessoas = custoPorLitroRodadoLitros / passageiros;
    document.getElementById("resultado_gasolina_litros").innerText = litros.toFixed(2);
    document.getElementById("resultado_custo").innerText = custoPorLitroRodadoLitros.toFixed(2);
    document.getElementById("resultado_custo_pessoa").innerText = custoPessoas.toFixed(2);
}
