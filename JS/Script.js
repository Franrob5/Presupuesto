// Espera a que todo el contenido del DOM esté cargado antes de ejecutar el script
document.addEventListener('DOMContentLoaded', () => {

    // --- Selección de Elementos del DOM ---
    const calculateBtn = document.getElementById('calculate-btn');
    const printBtn = document.getElementById('print-btn');
    const pdfBtn = document.getElementById('pdf-btn');
    const productRows = document.querySelectorAll('.product-row');

    const subtotalValueElem = document.getElementById('subtotal-value');
    const ivaValueElem = document.getElementById('iva-value');
    const totalValueElem = document.getElementById('total-value');
    const ahora12ValueElem = document.getElementById('ahora12-value');
    const ahora18ValueElem = document.getElementById('ahora18-value');

    // --- Constantes de Negocio ---
    const IVA_RATE = 0.21; // 21%
    const AHORA18_INTEREST_RATE = 0.35; // 35%

    // --- Funciones ---

    /**
     * Calcula los totales del presupuesto y actualiza la interfaz.
     */
    function calculateTotals() {
        let subtotal = 0;

        // Itera sobre cada fila de producto para calcular el subtotal
        productRows.forEach(row => {
            const quantityInput = row.querySelector('.quantity');
            const unitPriceInput = row.querySelector('.unit-price');
            const lineTotalInput = row.querySelector('.line-total');

            const quantity = parseFloat(quantityInput.value) |

                0;
            const unitPrice = parseFloat(unitPriceInput.value) |

                0;

            const lineTotal = quantity * unitPrice;
            lineTotalInput.value = lineTotal.toFixed(2);
            subtotal += lineTotal;
        });

        const iva = subtotal * IVA_RATE;
        const total = subtotal + iva;

        // Actualiza los valores en el DOM
        subtotalValueElem.textContent = `$${subtotal.toFixed(2)}`;
        ivaValueElem.textContent = `$${iva.toFixed(2)}`;
        totalValueElem.textContent = `$${total.toFixed(2)}`;

        // Calcula la financiación
        calculateFinancing(total);
    }

    /**
     * Calcula y muestra las opciones de financiación.
     * @param {number} total - El monto total del presupuesto.
     */
    function calculateFinancing(total) {
        // Ahora 12 - Sin interés
        const ahora12Installment = total > 0 ? total / 12 : 0;
        ahora12ValueElem.textContent = `$${ahora12Installment.toFixed(2)}`;

        // Ahora 18 - Con 35% de interés
        const totalAhora18 = total * (1 + AHORA18_INTEREST_RATE);
        const ahora18Installment = total > 0 ? totalAhora18 / 18 : 0;
        ahora18ValueElem.textContent = `$${ahora18Installment.toFixed(2)}`;
    }

    /**
     * Invoca la funcionalidad de impresión del navegador.
     */
    function printBudget() {
        window.print();
    }

    /**
     * Exporta el contenido del presupuesto a un archivo PDF.
     */
    function exportPDF() {
        const element = document.getElementById('app-container');
        const clientName = document.getElementById('client-name').value |

            'presupuesto';
        const fileName = `${clientName.replace(/\s+/g, '_')}.pdf`;

        const opt = {
            margin: 10,
            filename: fileName,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        // Llama a la librería html2pdf para generar el archivo
        html2pdf().from(element).set(opt).save();
    }

    // --- Asignación de Eventos ---
    calculateBtn.addEventListener('click', calculateTotals);
    printBtn.addEventListener('click', printBudget);
    pdfBtn.addEventListener('click', exportPDF);
});