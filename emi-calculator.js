/* /js/pages/emi-calculator.js (V6 - NEW) */

document.addEventListener("DOMContentLoaded", () => {
    const emiForm = document.getElementById("emi-calculator-form");
    if (!emiForm) return;

    const resultDiv = document.getElementById("emi-result");
    const emiAmountEl = document.getElementById("emi-amount");
    const totalInterestEl = document.getElementById("total-interest");
    const totalPaymentEl = document.getElementById("total-payment");

    emiForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const P = parseFloat(document.getElementById("emi-amount-input").value);
        let R = parseFloat(document.getElementById("emi-interest").value);
        let N = parseFloat(document.getElementById("emi-tenure").value);

        if (isNaN(P) || P <= 0 || isNaN(R) || R <= 0 || isNaN(N) || N <= 0) {
            alert("Please enter valid numbers for all fields.");
            return;
        }

        // Convert annual rate to monthly rate and tenure to months
        R = R / (12 * 100);
        N = N * 12;

        // EMI Formula
        const EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);

        if (!isFinite(EMI)) {
            // Handle edge case if interest is 0
            if (R === 0) {
                EMI = P / N;
            } else {
                alert("Error in calculation. Please check your inputs.");
                return;
            }
        }

        const totalPayment = EMI * N;
        const totalInterest = totalPayment - P;

        // Format to Indian Rupees
        const formatter = new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        });

        emiAmountEl.textContent = formatter.format(EMI);
        totalInterestEl.textContent = formatter.format(totalInterest);
        totalPaymentEl.textContent = formatter.format(totalPayment);
        
        resultDiv.style.display = "block";
    });
});