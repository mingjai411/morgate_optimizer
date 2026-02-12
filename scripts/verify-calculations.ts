import { calculateMortgage } from "../lib/financial-calculations";

const scenario = {
    purchasePrice: 300000,
    downPayment: 60000, // 20%
    interestRate: 4.0,
    amortizationYears: 30,
    termYears: 30,
    investmentInitial: 10000,
    investmentReturn: 7.0,
    appreciationRate: 3.0,
};

// Expected Principal = 240,000
// Monthly Payment formula: 240000 * (0.00333333333...) / (1 - (1+0.00333)^-360)
// = 240000 * 0.004774153...
// = 1145.79 roughly? No wait. 
// 4% / 12 = 0.00333333
// P = 240000
// n = 360
// M = P * r * (1+r)^n / ((1+r)^n - 1)
// M = 240000 * 0.00333333 * 3.313498 / 2.313498
// M = 800 * 3.313498 / 2.313498 ~= 1145.79

console.log("Running Verification...");
const result = calculateMortgage(scenario);

console.log(`Monthly Payment: $${result.monthlyPayment.toFixed(2)}`);
console.log(`Total Interest: $${result.totalInterest.toFixed(2)}`);
console.log(`Payoff Month: ${result.payoffMonth}`);
console.log("Yearly Summary (First 5 Years):");
console.table(result.yearlySummary.slice(0, 5));

if (Math.abs(result.monthlyPayment - 1145.80) < 1) {
    console.log("SUCCESS: Monthly Payment is within expected range.");
} else {
    console.log("FAILURE: Monthly Payment mismatch.");
}
