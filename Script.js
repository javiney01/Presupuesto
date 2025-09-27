const tipoSelect = document.getElementById("tipo");
const conceptoSelect = document.getElementById("concepto");
const budgetForm = document.getElementById("budgetForm");
const budgetTableBody = document.querySelector("#budgetTable tbody");
const exportBtn = document.getElementById("exportBtn");

const totalIngresosEl = document.getElementById("totalIngresos");
const totalEgresosEl = document.getElementById("totalEgresos");
const balanceEl = document.getElementById("balance");

let totalIngresos = 0;
let totalEgresos = 0;
let saldoAcumulado = 0;

const ingresos = [
    "SUELDO ANYI", "SUELDO JAVI", "TC", "AHORRO", "INCENTIVOS", "OTROS"
];

const egresos = [
    "ALQUILER", "ENERGIA", "TELEFONO", "AGUA", "BASURA", "ALIMENTOS", "SALUD",
    "INTERNET", "GAS", "COMBUSTIBLE", "MANTENIMIENTO", "PEAJE", "PASAJES",
    "VIAJES", "REGALOS", "CINE", "SALON", "BARBERO", "PROD. ANYI", "PROD. JAVI",
    "POPULAR", "TRABAJO", "RESERVAS", "TARJETA DE CREDITO", "OTROS EGRESOS",
    "CARGO INTERES", "CARRO", "SCOTIABANK"
];

// Formato RD$ con separador de miles
function formatoRD(monto) {
    return "RD$ " + monto.toLocaleString("es-DO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Actualizar lista de conceptos
tipoSelect.addEventListener("change", () => {
    conceptoSelect.innerHTML = '<option value="">Selecciona...</option>';
    const list = tipoSelect.value === "ingreso" ? ingresos : tipoSelect.value === "egreso" ? egresos : [];
    list.forEach(item => {
        const option = document.createElement("option");
        option.value = item;
        option.textContent = item;
        conceptoSelect.appendChild(option);
    });
});

// Actualizar totales y balance con color
function actualizarTotales() {
    totalIngresosEl.textContent = formatoRD(totalIngresos);
    totalEgresosEl.textContent = formatoRD(totalEgresos);

    const balanceValue = totalIngresos - totalEgresos;
    balanceEl.textContent = formatoRD(balanceValue);

    balanceEl.parentElement.classList.remove("balance-positivo", "balance-negativo", "balance-cero");
    if (balanceValue > 0) balanceEl.parentElement.classList.add("balance-positivo");
    else if (balanceValue < 0) balanceEl.parentElement.classList.add("balance-negativo");
    else balanceEl.parentElement.classList.add("balance-cero");
}

// Agregar movimiento
budgetForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fecha = document.getElementById("fecha").value;
    const tipo = tipoSelect.value;
    const concepto = conceptoSelect.value;
    const descripcion = document.getElementById("descripcion").value;
    const monto = parseFloat(document.getElementById("monto").value);

    if (tipo === "ingreso") totalIngresos += monto;
    if (tipo === "egreso") totalEgresos += monto;

    saldoAcumulado = totalIngresos - totalEgresos;

    actualizarTotales();

    const row = document.createElement("tr");
    row.classList.add(tipo);
    row.innerHTML = `
        <td>${fecha}</td>
        <td>${tipo}</td>
        <td>${concepto}</td>
        <td>${descripcion}</td>
        <td>${formatoRD(monto)}</td>
        <td>${formatoRD(saldoAcumulado)}</td>
    `;

    budgetTableBody.appendChild(row);
    budgetForm.reset();
    conceptoSelect.innerHTML = '<option value="">Selecciona tipo primero</option>';
});

// Exportar a Excel usando SheetJS
exportBtn.addEventListener("click", () => {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.table_to_sheet(document.getElementById("budgetTable"));
    XLSX.utils.book_append_sheet(wb, ws, "Presupuesto");
    XLSX.writeFile(wb, "Presupuesto.xlsx");
});
