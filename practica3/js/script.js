let transacciones = [
    { id: 1, descripcion: 'Compra Walmart', monto: 100.000 },
    { id: 2, descripcion: 'Combustible', monto: 30.000 },
    { id: 3, descripcion: 'Cena en PF Chang', monto: 15.000 },
    { id: 4, descripcion: 'Zara', monto: 20.000 }
];

let nextId = 5;

function calcularTotalContado() {
    return transacciones.reduce((sum, t) => sum + t.monto, 0);
}

function calcularTotalConInteres(totalContado) {
    return totalContado * 1.026;
}

function calcularCashBack(totalContado) {
    return totalContado * 0.001;
}

function calcularMontoFinal(totalConInteres, cashBack) {
    return totalConInteres - cashBack;
}

function obtenerTextoEstadoCuenta() {
    const totalContado = calcularTotalContado();
    const totalConInteres = calcularTotalConInteres(totalContado);
    const cashBack = calcularCashBack(totalContado);
    const montoFinal = calcularMontoFinal(totalConInteres, cashBack);
    const formato = (num) => num.toFixed(3);

    let texto = `ESTADO DE CUENTA\n`;
    texto += `================\n`;
    texto += `Transacciones:\n`;
    transacciones.forEach(t => {
        texto += `${t.id}. ${t.descripcion} - ₡${formato(t.monto)}\n`;
    });
    texto += `\n`;
    texto += `Total contado: ₡${formato(totalContado)}\n`;
    texto += `Total con interés (2.6%): ₡${formato(totalConInteres)}\n`;
    texto += `Cash back (0.1%): ₡${formato(cashBack)}\n`;
    texto += `Monto final a pagar: ₡${formato(montoFinal)}\n`;

    return texto;
}

function renderizarEstadoCuenta() {
    const estadoCuentaDiv = document.getElementById('estadoCuenta');
    estadoCuentaDiv.innerText = obtenerTextoEstadoCuenta();
}

function agregarTransaccion(descripcion, monto) {
    const nueva = {
        id: nextId++,
        descripcion: descripcion,
        monto: parseFloat(monto)
    };
    transacciones.push(nueva);
}

function descargarEstadoCuenta() {
    const contenido = obtenerTextoEstadoCuenta();
    const blob = new Blob([contenido], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'estado_cuenta.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarEstadoCuenta();

    document.getElementById('btnGenerar').addEventListener('click', renderizarEstadoCuenta);
    document.getElementById('btnDescargar').addEventListener('click', descargarEstadoCuenta);

    const form = document.getElementById('formTransaccion');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const descripcion = document.getElementById('descripcion').value.trim();
        const monto = parseFloat(document.getElementById('monto').value);
        if (descripcion && !isNaN(monto) && monto > 0) {
            agregarTransaccion(descripcion, monto);
            document.getElementById('descripcion').value = '';
            document.getElementById('monto').value = '';
            renderizarEstadoCuenta();
        } else {
            alert('Por favor ingresa una descripción y un monto válido.');
        }
    });
});