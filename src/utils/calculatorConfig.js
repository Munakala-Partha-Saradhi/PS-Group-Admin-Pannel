/**
 * CALCULATOR DATA - Simulated Backend Response
 * This file simulates the API response for the incentive calculator
 * In production, this would come from: POST /api/calculate-incentive
 */

export const CALCULATOR_CONFIG = {
  // Sample calculation examples for different scenarios
  sampleCalculations: [
    {
      id: "sample_1",
      segment: "premium_segment",
      input: 5,
      salesValue: 50000000,
      digitalSpend: 100000,
      result: {
        basePayout: 1000000,
        executiveIncentive: 75000,
        digitalReimbursement: 50000,
        totalIncentive: 1125000,
        tier: 3,
      },
    },
    {
      id: "sample_2",
      segment: "luxury_segment",
      input: 7,
      salesValue: 100000000,
      digitalSpend: 200000,
      result: {
        basePayout: 3500000,
        executiveIncentive: 175000,
        digitalReimbursement: 200000,
        totalIncentive: 3875000,
        tier: 4,
      },
    },
  ],

  // Helper texts and tooltips
  helpTexts: {
    unitsInput: "Enter the number of units sold during the quarter",
    areaInput: "Enter the total area in square feet for PS Logistic Park",
    salesValue: "Enter the total sales value in INR",
    digitalSpend:
      "Enter your digital marketing expenses (Google, Meta, LinkedIn, etc.)",
    basePayout: "Commission based on sales value × payout percentage",
    executiveIncentive: "Fixed incentive per unit/booking sold",
    digitalReimbursement:
      "Reimbursement for digital marketing spend based on tier achieved",
  },

  // Calculation formulas for reference
  formulas: {
    basePayout: "Sales Value × Slab Payout Percentage",
    executiveIncentive: "Per Unit Amount × Number of Units",
    digitalReimbursement: "MIN(Digital Spend × Reimbursement %, Max Cap)",
    totalIncentive: "Base Payout + Executive Incentive + Digital Reimbursement",
  },

  // Validation rules
  validation: {
    minUnits: 1,
    maxUnits: 100,
    minArea: 1000,
    maxArea: 500000,
    minSalesValue: 100000,
    maxSalesValue: 1000000000,
    minDigitalSpend: 0,
    maxDigitalSpend: 10000000,
  },

  // Info modal content
  infoContent: {
    digitalReimbursement: {
      title: "Digital Reimbursement Policy",
      description:
        "The digital reimbursement policy covers expenses for approved digital advertising platforms.",
      platforms: [
        "Google Ads",
        "Meta (Facebook/Instagram) Ads",
        "LinkedIn Ads",
        "YouTube Ads",
        "Real Estate Portals (99acres, MagicBricks, Housing.com)",
      ],
      requirements: [
        "Valid invoices with official billing",
        "Campaign must be related to PS Group properties",
        "Proof of spend required (screenshots not accepted)",
        "Quarterly submission basis",
        "Subject to achievement verification",
      ],
      note: "Reimbursement is calculated as a percentage of your actual spend, subject to your achieved tier and maximum cap per segment.",
      highlight: "Only valid invoices with official billing will be accepted.",
    },
    executiveIncentive: {
      title: "Executive Incentive",
      description:
        "Fixed incentive amount paid per unit sold, regardless of slab qualification.",
      note: "This is in addition to your base payout and digital reimbursement.",
    },
  },

  // Important notes for display
  importantNotes: [
    "Calculations are based on Q3 incentive program (Oct - Dec 2025)",
    "Digital reimbursement requires valid invoices from recognized platforms",
    "Actual payouts subject to achievement verification and terms",
    "Executive incentive is applicable on each unit sold",
    "Reimbursement percentage linked to achieved incentive slab",
  ],

  // Currency formatting options
  currencyFormat: {
    locale: "en-IN",
    currency: "INR",
    notation: "compact",
    compactDisplay: "short",
  },
};

/**
 * EXPECTED API REQUEST/RESPONSE FORMAT
 *
 * Request:
 * POST /api/calculate-incentive
 * {
 *   "user_id": "CP2025001",
 *   "segment_id": "premium_segment",
 *   "units_or_area": 5,
 *   "sales_value": 50000000,
 *   "digital_spend": 100000,
 *   "calculation_date": "2025-10-15"
 * }
 *
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "calculation_id": "CALC_2025_001234",
 *     "user_id": "CP2025001",
 *     "calculation": {
 *       "basePayout": 1000000,
 *       "basePayoutPercentage": 2.0,
 *       "executiveIncentive": 75000,
 *       "executiveIncentivePerUnit": 15000,
 *       "digitalReimbursement": 50000,
 *       "digitalReimbursementPercentage": 50,
 *       "totalIncentive": 1125000,
 *       "applicableSlab": {
 *         "tier": 3,
 *         "range": "5-6 units",
 *         "payoutPercentage": 2.0,
 *         "reimbursementPercentage": 50,
 *         "maxReimbursement": 150000
 *       }
 *     },
 *     "segment": {
 *       "id": "premium_segment",
 *       "name": "Premium Segment",
 *       "digitalLimit": 300000
 *     },
 *     "userInputs": {
 *       "unitsOrArea": 5,
 *       "salesValue": 50000000,
 *       "digitalSpend": 100000
 *     },
 *     "breakdown": {
 *       "basePayoutDetails": "₹50,000,000 × 2.0% = ₹1,000,000",
 *       "executiveIncentiveDetails": "₹15,000 × 5 units = ₹75,000",
 *       "digitalReimbursementDetails": "₹100,000 × 50% = ₹50,000 (Max: ₹1,50,000)"
 *     },
 *     "metadata": {
 *       "calculatedAt": "2025-10-15T10:30:00Z",
 *       "programPeriod": "Q3 (Oct to Dec 2025)",
 *       "currency": "INR",
 *       "version": "1.0"
 *     }
 *   },
 *   "message": "Incentive calculated successfully"
 * }
 */
