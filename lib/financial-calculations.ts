export type MortgageScenarioInput = {
    purchasePrice: number;
    downPayment: number;
    interestRate: number; // Annual %
    amortizationYears: number;
    extraMonthlyPayment?: number;
    annualLumpSum?: number;
    investmentInitial: number;
    investmentReturn: number; // Annual %
    appreciationRate?: number; // Annual %
    inflationRate?: number; // Annual %
};

export type MonthlyAmortization = {
    month: number;
    payment: number;
    principalPayment: number;
    interestPayment: number;
    remainingBalance: number;
    totalInterestPaid: number;
};

export type YearlySummary = {
    year: number;
    mortgageBalance: number;
    propertyValue: number;
    investmentValue: number;
    netWorth: number;
    totalInterestPaid: number;
    equity: number;
};

export type CalculationResult = {
    monthlyPayment: number; // Base required payment
    totalInterest: number;
    payoffDate: Date;
    payoffMonth: number; // Number of months to payoff
    amortizationSchedule: MonthlyAmortization[];
    yearlySummary: YearlySummary[];
};

export function calculateMortgage(input: MortgageScenarioInput): CalculationResult {
    const principal = input.purchasePrice - input.downPayment;
    const monthlyRate = input.interestRate / 100 / 12;
    const totalMonths = input.amortizationYears * 12;

    // Calculate base monthly payment (P * r(1+r)^n / ((1+r)^n - 1))
    let monthlyPayment = 0;
    if (monthlyRate === 0) {
        monthlyPayment = principal / totalMonths;
    } else {
        monthlyPayment =
            (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }

    const amortizationSchedule: MonthlyAmortization[] = [];
    const yearlySummary: YearlySummary[] = [];

    let balance = principal;
    let totalInterestPaid = 0;
    let currentMonth = 0;

    // Investment tracking
    let investmentBalance = input.investmentInitial;
    const monthlyInvestmentReturn = input.investmentReturn / 100 / 12; // Simplified monthly compounding

    // Property value tracking
    let propertyValue = input.purchasePrice;
    const monthlyAppreciation = input.appreciationRate ? input.appreciationRate / 100 / 12 : 0;

    // We simulate until balance is 0 or max 100 years to avoid infinite loops
    const maxSimulationMonths = 100 * 12;

    while (balance > 0.01 && currentMonth < maxSimulationMonths) {
        currentMonth++;

        // Calculate interest for this month
        const interestPayment = balance * monthlyRate;

        // Determine total payment for this month
        let actualPayment = monthlyPayment;

        // Add extra payments if any
        if (input.extraMonthlyPayment) {
            actualPayment += input.extraMonthlyPayment;
        }

        // Add annual lump sum (every 12th month)
        if (input.annualLumpSum && currentMonth % 12 === 0) {
            actualPayment += input.annualLumpSum;
        }

        // Cap payment to remaining balance
        let principalPayment = actualPayment - interestPayment;
        if (balance + interestPayment < actualPayment) {
            actualPayment = balance + interestPayment;
            principalPayment = balance;
        }

        balance -= principalPayment;
        totalInterestPaid += interestPayment;

        // Update investment
        // Assuming investment grows monthly
        investmentBalance = investmentBalance * (1 + monthlyInvestmentReturn);

        // Update property value
        propertyValue = propertyValue * (1 + monthlyAppreciation);

        amortizationSchedule.push({
            month: currentMonth,
            payment: actualPayment,
            principalPayment,
            interestPayment,
            remainingBalance: Math.max(0, balance),
            totalInterestPaid
        });

        // End of year summary
        if (currentMonth % 12 === 0 || balance <= 0.01) {
            // If balance reached 0 mid-year, we should project investment/property growth for remainder of year?
            // For simplicity, we just take the snapshot at the repayment month for the final year snippet,
            // or we continue simulating investment growth until the simulation end matches the comparison timeframe?
            // The requirement says "Project investment value across full mortgage period".
            // If early payoff, we should probably continue investment projection until the original term end or longer?
            // For now, I'll store the summary as we go.

            // Note: If payoff happens mid-year, we record it.
            // However, to make comparison charts consistent (e.g. 30 years), we might need to continue simulating
            // investment growth and property value even after mortgage is paid off.
        }
    }

    // If paid off early, continue generating yearly summaries until full amortization term
    // to allow comparison.
    // Actually, we should probably simulate for the full 'term_years' or 'amortization_years'.
    // Let's use amortization_years as the timeline baseline.

    const simulationYears = input.amortizationYears;

    // Re-run simulation logic to generate clean YearlySummary for the full duration
    // Reset specific tracking variables for yearly loop
    // Re-run simulation logic to generate clean YearlySummary for the full duration
    // Reset specific tracking variables for yearly loop

    // Reuse the logic? Or just process the schedule?
    // Processing schedule is safer.

    // But schedule stops when loan is paid.
    // We need to extend investment/property projection.

    for (let year = 1; year <= simulationYears; year++) {
        // Find the schedule item for month = year * 12
        // If loan paid off before, use 0 balance.
        const scheduleItem = amortizationSchedule.find(m => m.month === year * 12);
        const lastItem = amortizationSchedule[amortizationSchedule.length - 1];

        let currentBalance = 0;
        let currentTotalInterest = lastItem ? lastItem.totalInterestPaid : 0;

        if (scheduleItem) {
            currentBalance = scheduleItem.remainingBalance;
            currentTotalInterest = scheduleItem.totalInterestPaid;
        } else if (amortizationSchedule.length > 0) {
            // Loan already paid off
            currentBalance = 0;
            currentTotalInterest = lastItem.totalInterestPaid;
        }

        // Calculate Investment Value at year end
        // FV = P * (1+r)^n
        // Calculate Investment Value at year end
        // FV = P * (1+r)^n
        // Simple annual compounding for investment per requirement 3.3 ("Calculate compound growth annually or monthly")
        // I used monthly above. I should stick to one. Monthly is more precise.
        // FV = P * (1 + r_monthly)^(year*12)
        const investmentValue = input.investmentInitial * Math.pow(1 + monthlyInvestmentReturn, year * 12);

        // Property Value
        const propValue = input.purchasePrice * Math.pow(1 + monthlyAppreciation, year * 12);

        // Net Worth
        // (Property Value - Remaining Mortgage Balance) + Investment Value
        const netWorth = (propValue - currentBalance) + investmentValue;

        yearlySummary.push({
            year,
            mortgageBalance: currentBalance,
            propertyValue: propValue,
            investmentValue,
            netWorth,
            totalInterestPaid: currentTotalInterest,
            equity: propValue - currentBalance
        });
    }

    const payoffDate = new Date();
    payoffDate.setMonth(payoffDate.getMonth() + currentMonth);

    return {
        monthlyPayment,
        totalInterest: totalInterestPaid,
        payoffDate,
        payoffMonth: currentMonth,
        amortizationSchedule,
        yearlySummary
    };
}
