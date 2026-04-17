/**
 * EMI Calculator Configuration
 * Professional loan/interest calculator with amortization schedule
 */

export const EMI_CALCULATOR_CONFIG = {
  // Default values for inputs
  defaults: {
    loanAmount: 1000000,
    interestRate: 8.5,
    tenureYears: 10,
    tenureMonths: 0,
  },

  // Input validation rules
  validation: {
    loanAmount: {
      min: 10000,
      max: 100000000,
      step: 1000,
      label: "Loan Amount",
      placeholder: "Enter loan amount",
    },
    interestRate: {
      min: 1,
      max: 30,
      step: 0.1,
      label: "Interest Rate (% p.a.)",
      placeholder: "Enter interest rate",
    },
    tenureYears: {
      min: 0,
      max: 30,
      step: 1,
      label: "Tenure (Years)",
      placeholder: "Years",
    },
    tenureMonths: {
      min: 0,
      max: 11,
      step: 1,
      label: "Tenure (Months)",
      placeholder: "Months",
    },
  },

  // EMI Formula explanation
  formulaInfo: {
    title: "EMI Calculation Formula",
    formula: "EMI = [P × R × (1+R)^N] / [(1+R)^N-1]",
    parameters: [
      {
        symbol: "P",
        name: "Principal Amount",
        description: "The total loan amount borrowed",
      },
      {
        symbol: "R",
        name: "Monthly Interest Rate",
        description: "Annual rate / 12 / 100",
      },
      {
        symbol: "N",
        name: "Tenure in Months",
        description: "Total number of monthly installments",
      },
    ],
  },

  // Help texts
  helpTexts: {
    loanAmount:
      "Enter the total loan amount you wish to borrow. This is the principal amount.",
    interestRate:
      "Enter the annual interest rate offered by the lender. This will be converted to monthly rate for calculations.",
    tenure:
      "Enter the loan repayment period. You can specify in years and months (e.g., 5 years 6 months).",
    emi: "Your monthly installment amount. This remains fixed throughout the loan tenure.",
    totalInterest: "Total interest you will pay over the entire loan period.",
    totalPayable: "Total amount you will pay including principal and interest.",
    prepayment:
      "Increasing your EMI reduces your loan tenure and total interest paid. Use this to see the savings.",
  },

  // EMI adjustment presets
  adjustmentPresets: [
    { label: "+5%", value: 5 },
    { label: "+10%", value: 10 },
    { label: "+15%", value: 15 },
    { label: "+20%", value: 20 },
    { label: "+25%", value: 25 },
  ],

  // Chart configuration
  chartConfig: {
    showYearlyBreakup: true,
    showMonthlyBreakup: false, // Can be toggled
    maxDataPoints: 12, // Show max 12 years in chart for readability
  },

  // Important notes
  importantNotes: [
    "EMI remains constant throughout the loan tenure",
    "Initial EMIs have higher interest component",
    "Later EMIs have higher principal component",
    "Increasing EMI can significantly reduce total interest",
    "Processing fees and other charges are not included in calculations",
  ],

  // Sample calculation for reference
  sampleCalculation: {
    input: {
      loanAmount: 1000000,
      interestRate: 8.5,
      tenureYears: 10,
      tenureMonths: 0,
    },
    output: {
      monthlyEMI: 12382,
      totalInterest: 485840,
      totalPayable: 1485840,
      tenureMonths: 120,
    },
  },
};

export const EMI_INFO_CONTENT = {
  whatIsEMI: {
    title: "What is EMI?",
    content: [
      "EMI (Equated Monthly Installment) is a fixed payment amount made by a borrower to a lender at a specified date each calendar month.",
      "It comprises both principal and interest components.",
      "The EMI amount remains constant throughout the loan tenure, but the principal and interest components change with each payment.",
    ],
  },
  howItWorks: {
    title: "How EMI Works",
    content: [
      "Initially, the interest component is higher and principal component is lower",
      "As you repay, the principal component increases and interest component decreases",
      "By the end of tenure, you would have paid back the entire principal plus interest",
    ],
  },
  prepaymentBenefits: {
    title: "Benefits of Increasing EMI",
    content: [
      "Reduces overall loan tenure significantly",
      "Saves substantial amount on total interest",
      "Helps you become debt-free faster",
      "Improves your credit score",
      "Even a small increase (10-15%) can make a big difference",
    ],
  },
  factors: {
    title: "Factors Affecting EMI",
    factors: [
      { name: "Loan Amount", impact: "Higher amount = Higher EMI" },
      { name: "Interest Rate", impact: "Higher rate = Higher EMI" },
      {
        name: "Loan Tenure",
        impact: "Longer tenure = Lower EMI (but higher total interest)",
      },
      { name: "Prepayment", impact: "Higher EMI = Lower tenure & interest" },
    ],
  },
};

export default EMI_CALCULATOR_CONFIG;
