

const SomarValores = () => {
    const pnumero = document.getElementById('first-number-input').value;
    const snumero = document.getElementById('second-number-input').value;
    const somaValores = Number(pnumero) + Number(snumero);

    console.log(`${somaValores}`);

}


const SubtrairValores = () => {
    const pnumero = document.getElementById('first-number-input').value;
    const snumero = document.getElementById('second-number-input').value;
    const subtrairValores = Number(pnumero) - Number(snumero);

    console.log(`${subtrairValores}`);
}


const MultiplicarValores = () => {
    const pnumero = document.getElementById('first-number-input').value;
    const snumero = document.getElementById('second-number-input').value;
    const multiplicar = Number(pnumero) * Number(snumero);

    console.log(`${multiplicar}`);
}


const DividirValores = () => {
    const pnumero = document.getElementById('first-number-input').value;
    const snumero = document.getElementById('second-number-input').value;

    if (Number(snumero) === 0) {
        console.log("Não é possível dividir por zero");
    } else {
        const dividirValores = Number(pnumero) / Number(snumero);
        console.log(`${dividirValores}`);
    }
}


const RestoDaDivisaoDosValores = () => {
    const pnumero = document.getElementById('first-number-input').value;
    const snumero = document.getElementById('second-number-input').value;

    if (Number(snumero) === 0) {
        console.log("Não é possível dividir por zero");
    } else {
        const resto = Number(pnumero) % Number(snumero);
        console.log(`${resto}`);
    }
}

