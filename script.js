const resultado = document.querySelector('#resultado');
const consumo = document.querySelector('#consumo');
const tarifa = document.querySelector('#tarifa');

const calc = () => {

    if (consumo.value !== '' && tarifa.value !== '') {
        
        const valorConsumo = parseFloat(consumo.value);
        const valorTarifa = parseFloat(tarifa.value);
        
        const calckwh = (valorConsumo * valorTarifa).toFixed(2);

        resultado.innerHTML = `Seu consumo de energia total é R$ ${calckwh}`;
    } else {
        resultado.innerHTML = "Preencha todos os campos!";
    }
};