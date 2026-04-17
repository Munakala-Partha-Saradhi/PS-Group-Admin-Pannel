


import Q1PDF from "../assets/schemes/Q1_Incentive_Program.pdf";
import Q2PDF from "../assets/schemes/Q2_Incentive_Program.pdf";
import Q3PDF from "../assets/schemes/Q3_Incentive_Program.pdf";
import Q4PDF from "../assets/schemes/Q4_Incentive_Program.pdf";

// ============================================
// getCurrentFiscalPeriod — always defaults to Q4
// ============================================
export const getCurrentFiscalPeriod = () => {
  const now = new Date();
  const month = now.getMonth() + 1;
  let fiscalYear, quarter;

  if (month >= 4 && month <= 6) {
    quarter = "Q4";
    fiscalYear = "2025-26";
  } else if (month >= 7 && month <= 9) {
    quarter = "Q2";
    fiscalYear = "2025-26";
  } else if (month >= 10 && month <= 12) {
    quarter = "Q3";
    fiscalYear = "2025-26";
  } else {
    quarter = "Q4";
    fiscalYear = "2025-26";
  }
  return { fiscalYear, quarter };
};

export const AVAILABLE_YEARS = ["2025-26"];

export const AVAILABLE_QUARTERS = [
  { id: "Q1", label: "Q1 (Apr – Jun)" },
  { id: "Q2", label: "Q2 (Jul – Sep)" },
  { id: "Q3", label: "Q3 (Oct – Dec)" },
  { id: "Q4", label: "Q4 (Jan – Mar)" },
];

export const PDF_PATHS = {
  Q1: Q1PDF,
  Q2: Q2PDF,
  Q3: Q3PDF,
  Q4: Q4PDF,
};

// ============================================
// SCHEMES DATA
// ============================================
export const SCHEMES_BY_PERIOD = {
  "2025-26": {
    Q1: {
      programTitle: "Q1 Incentive Program",
      period: "1st March – 30th June 2025",
      tagline: "BUILT ON TRUST. RISING WITH YOU.",
      welcomeMessage:
        "At PS Group, we have always believed that success is never a solo journey. It is built on trust, strengthened by commitment and nurtured through the decades-long partnerships we deeply cherish.",
      programHighlight:
        "As we step into an exciting new phase of growth, we are thrilled to share that we are launching over 15 Million sq.ft. of new developments this year.",
      additionalBenefit:
        "Exclusive channel partner incentives designed to reward your dedication.",
      pdfKey: "Q1",
      segments: [
        {
          id: "premium",
          name: "Premium Segment Projects",
          description: "Starting value up to ₹2.5 Cr.",
          projects: {
            readyToMove: ["The 102", "One 10", "Jiva", "Montage", "Abacus"],
            ongoing: ["Jade Grove", "The Dominion"],
          },
          digitalLimit: null,
          currency: "INR",
          gradient: ["#173B7A", "#2459B6"],
          textLight: true,
          slabs: [
            { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 2, units: "3-4 units", payoutPercentage: 2.25, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 3, units: "5-6 units", payoutPercentage: 2.5, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 4, units: "7-8 units", payoutPercentage: 2.75, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 5, units: "9-10 units", payoutPercentage: 3.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 6, units: "11-14 units", payoutPercentage: 3.5, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 7, units: "15 & above", payoutPercentage: 4.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
          ],
          executiveIncentive: { amount: 15000 },
        },
        {
          id: "luxury",
          name: "Luxury Segment Projects",
          description: "Starting value ₹2.5 Cr – ₹6 Cr.",
          projects: {
            readyToMove: ["Vyom"],
            ongoing: ["Onelo (Tower 11)", "Vaanya", "Navyom", "Sansara", "Quintessa"],
          },
          digitalLimit: null,
          currency: "INR",
          gradient: ["#EFE6D8", "#E7D8BF"],
          textLight: false,
          slabs: [
            { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 2, units: "3-5 units", payoutPercentage: 2.5, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 3, units: "6-8 units", payoutPercentage: 3.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 4, units: "9 & above", payoutPercentage: 3.5, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
          ],
          executiveIncentive: { amount: 25000 },
        },
        {
          id: "ultra_luxury",
          name: "Ultra-Luxury Segment Projects",
          description: "Starting value ₹6 Cr and above.",
          projects: {
            readyToMove: ["The Reserve", "Anassa", "Aurus", "Esmeralda"],
            ongoing: ["Antares", "Avyana"],
          },
          digitalLimit: null,
          currency: "INR",
          gradient: ["#ECECEC", "#E3E3E3"],
          textLight: false,
          slabs: [
            { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 2, units: "3-4 units", payoutPercentage: 2.25, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 3, units: "5-7 units", payoutPercentage: 2.5, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 4, units: "8 & above", payoutPercentage: 3.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
          ],
          executiveIncentive: { amount: 40000 },
        },
      ],
      annualOperatingPlan: [
        { range: "30 Cr. – 50 Cr.", payout: 0.15 },
        { range: "50 Cr. – 70 Cr.", payout: 0.30 },
        { range: "70 Cr. – 90 Cr.", payout: 0.50 },
        { range: "90 Cr. – 110 Cr.", payout: 0.70 },
        { range: "110 Cr. – 120 Cr.", payout: 0.90 },
        { range: "120 Cr. and above", payout: 1.00 },
      ],
      termsAndConditions: [
        { id: 1, condition: "The above incentives are valid from 1st March – 30th June 2025." },
        { id: 2, condition: "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion." },
        { id: 3, condition: "PS Group reserves the right to modify/amend/withdraw the Programme terms and benefits." },
        { id: 4, condition: "Participation implies acceptance of these terms and waiver of claims against PS Group." },
      ],
      disclaimer: "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion. PS Group reserves the right to modify/amend/withdraw the Programme terms and benefits.",
      contactInfo: { website: "www.psgroup.in", email: "NA" },
    },

    Q2: {
      programTitle: "Q2 Incentive Program",
      period: "July to September, 2025",
      tagline: "BUILT ON TRUST. RISING WITH YOU.",
      welcomeMessage:
        "The outstanding response to our last Incentive Program is a testament to the strength of our partnership. Your commitment and collaboration have played a vital role in our growth.",
      programHighlight:
        "We are excited to introduce our newest offering – PS Logistics Park, adding another dynamic asset to our diverse and growing portfolio.",
      additionalBenefit:
        "Executive incentive will be applicable on each unit sold, regardless of slab qualification.",
      pdfKey: "Q2",
      segments: [
        {
          id: "premium",
          name: "Premium Segment",
          projects: { ongoing: ["Jade Grove", "One10 (Tower 11)", "Vaanya"] },
          digitalLimit: null,
          currency: "INR",
          gradient: ["#173B7A", "#2459B6"],
          textLight: true,
          slabs: [
            { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 2, units: "3-5 units", payoutPercentage: 2.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 3, units: "6-8 units", payoutPercentage: 3.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 4, units: "9-11 units", payoutPercentage: 3.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 5, units: "12 & above", payoutPercentage: 4.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
          ],
          executiveIncentive: { amount: 15000 },
        },
        {
          id: "luxury",
          name: "Luxury Segment",
          projects: { ongoing: ["Sansara"] },
          digitalLimit: null,
          currency: "INR",
          gradient: ["#EFE6D8", "#E7D8BF"],
          textLight: false,
          slabs: [
            { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 2, units: "3-5 units", payoutPercentage: 2.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 3, units: "6-8 units", payoutPercentage: 3.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 4, units: "9 & above", payoutPercentage: 3.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
          ],
          executiveIncentive: { amount: 25000 },
        },
        {
          id: "ultra_luxury",
          name: "Ultra-Luxury Segment",
          projects: { ongoing: ["Antares", "Avyana", "Quintessa"] },
          digitalLimit: null,
          currency: "INR",
          gradient: ["#ECECEC", "#E3E3E3"],
          textLight: false,
          slabs: [
            { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 2, units: "3-5 units", payoutPercentage: 3.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 3, units: "6 & above", payoutPercentage: 3.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
          ],
          executiveIncentive: { amount: 40000 },
        },
        {
          id: "ready_to_move",
          name: "Ready to Move In Segment",
          projects: {
            readyToMove: ["One 10 (Ph I & II)", "Jiva Homes", "Montage", "Abacus", "The Reserve", "Aurus", "Vyom", "Navyom", "The Volt", "The Dominion"],
          },
          digitalLimit: null,
          currency: "INR",
          gradient: ["#F9E8D6", "#F9E8D6"],
          textLight: false,
          slabs: [
            { tier: 1, units: "1 unit", payoutPercentage: 2.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 2, units: "2 units", payoutPercentage: 3.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 3, units: "3 units", payoutPercentage: 3.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 4, units: "4 & above", payoutPercentage: 4.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
          ],
          executiveIncentive: { amount: 50000 },
        },
        {
          id: "ps_logistics_park",
          name: "PS Logistics Park",
          badge: "NEW LAUNCH",
          note: "1.8 Million sq.ft. on Kona Expressway",
          projects: { newLaunch: ["PS Logistic Park"] },
          digitalLimit: null,
          currency: "INR",
          measurementUnit: "sq.ft.",
          gradient: ["#1a1a2e", "#16213e"],
          textLight: true,
          slabs: [
            { tier: 1, area: "Upto 35000 sq.ft.", payoutPercentage: 2.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 2, area: "35001–70000 sq.ft.", payoutPercentage: 2.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 3, area: "70001–105000 sq.ft.", payoutPercentage: 3.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
            { tier: 4, area: "105001 sq.ft. & above", payoutPercentage: 3.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
          ],
          executiveIncentive: { amount: 25000 },
        },
      ],
      annualOperatingPlan: [
        { range: "30 Cr. – 50 Cr.", payout: 0.15 },
        { range: "50 Cr. – 70 Cr.", payout: 0.30 },
        { range: "70 Cr. – 90 Cr.", payout: 0.50 },
        { range: "90 Cr. – 110 Cr.", payout: 0.70 },
        { range: "110 Cr. – 120 Cr.", payout: 0.90 },
        { range: "120 Cr. and above", payout: 1.00 },
      ],
      termsAndConditions: [
        { id: 1, condition: "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion." },
        { id: 2, condition: "PS Group reserves the right to modify/amend/withdraw the Programme terms and benefits." },
        { id: 3, condition: "Participation implies acceptance of these terms and waiver of claims against PS Group." },
        { id: 4, condition: "Executive incentive will be applicable on each unit sold, regardless of slab qualification." },
      ],
      disclaimer: "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion.",
      contactInfo: { website: "www.psgroup.in", email: "N/A" },
    },

    Q3: {
      programTitle: "Q3 Incentive Program",
      programSubtitle: "Channel Partner Digital Expenses Reimbursement Policy",
      period: "Q3 (October to December 2025)",
      tagline: "ONWARD. UPWARD. TOGETHER.",
      welcomeMessage:
        "The success of our ongoing Incentive Program reflects the power of our collaboration. Your commitment and trust have been key drivers of our shared success.",
      programHighlight:
        "We're thrilled to roll out a brand-new inclusion for Q3 — the Channel Partner Digital Expenses Reimbursement Policy, live from October to December 2025!",
      additionalBenefit:
        "And here's the best part — this is over and above your existing Channel Partner Incentive Slabs.",
      pdfKey: "Q3",
      segments: [
        {
          id: "premium",
          name: "Premium Segment",
          projects: { ongoing: ["Vaanya", "Jade Grove"] },
          digitalLimit: 300000,
          currency: "INR",
          gradient: ["#173B7A", "#2459B6"],
          textLight: true,
          slabs: [
            { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 60000 },
            { tier: 2, units: "3-4 units", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 150000 },
            { tier: 3, units: "5-6 units", payoutPercentage: 3.0, reimbursementPercentage: 80, reimbursementAmount: 240000 },
            { tier: 4, units: "7 & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 300000 },
          ],
          executiveIncentive: { amount: 15000 },
        },
        {
          id: "luxury",
          name: "Luxury Segment",
          projects: { ongoing: ["Sansara"] },
          digitalLimit: 500000,
          currency: "INR",
          gradient: ["#EFE6D8", "#E7D8BF"],
          textLight: false,
          slabs: [
            { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 100000 },
            { tier: 2, units: "3-4 units", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 250000 },
            { tier: 3, units: "5-6 units", payoutPercentage: 3.0, reimbursementPercentage: 80, reimbursementAmount: 400000 },
            { tier: 4, units: "7 & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 500000 },
          ],
          executiveIncentive: { amount: 25000 },
        },
        {
          id: "ultra_luxury",
          name: "Ultra-Luxury Segment",
          projects: { ongoing: ["Antares", "Avyana", "Quintessa"] },
          digitalLimit: 700000,
          currency: "INR",
          gradient: ["#ECECEC", "#E3E3E3"],
          textLight: false,
          slabs: [
            { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 140000 },
            { tier: 2, units: "3-5 units", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 350000 },
            { tier: 3, units: "6 & above", payoutPercentage: 3.0, reimbursementPercentage: 100, reimbursementAmount: 700000 },
          ],
          executiveIncentive: { amount: 40000 },
        },
        {
          id: "ready_to_move",
          name: "Ready to Move In Segment",
          projects: {
            readyToMove: ["One10 (Phase II)", "One10 (Tower 11)", "Montage", "Abacus", "The Reserve", "Navyom", "The Volt", "The Dominion"],
          },
          digitalLimit: 500000,
          currency: "INR",
          gradient: ["#F9E8D6", "#F9E8D6"],
          textLight: false,
          slabs: [
            { tier: 1, units: "1 unit", payoutPercentage: 2.5, reimbursementPercentage: 20, reimbursementAmount: 100000 },
            { tier: 2, units: "2 units", payoutPercentage: 3.0, reimbursementPercentage: 50, reimbursementAmount: 250000 },
            { tier: 3, units: "3 & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 500000 },
          ],
          executiveIncentive: { amount: 50000 },
        },
        {
          id: "ps_logistics_park",
          name: "PS Logistics Park",
          badge: "NEW LAUNCH",
          note: "Considered as a separate Segment",
          projects: { newLaunch: ["PS Logistic Park"] },
          digitalLimit: 300000,
          currency: "INR",
          measurementUnit: "sq.ft.",
          gradient: ["#1a1a2e", "#16213e"],
          textLight: true,
          slabs: [
            { tier: 1, area: "Upto 25000 sq.ft.", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 60000 },
            { tier: 2, area: "25001–60000 sq.ft.", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 150000 },
            { tier: 3, area: "60001–100000 sq.ft.", payoutPercentage: 3.0, reimbursementPercentage: 80, reimbursementAmount: 240000 },
            { tier: 4, area: "100001 sq.ft. & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 300000 },
          ],
          executiveIncentive: { amount: 25000 },
        },
      ],
      annualOperatingPlan: [
        { range: "30 Cr. – 50 Cr.", payout: 0.15 },
        { range: "50.01 Cr. – 70 Cr.", payout: 0.30 },
        { range: "70.01 Cr. – 90 Cr.", payout: 0.50 },
        { range: "90.01 Cr. – 110 Cr.", payout: 0.70 },
        { range: "110.01 Cr. – 120 Cr.", payout: 0.90 },
        { range: "120.01 Cr. and above", payout: 1.00 },
      ],
      termsAndConditions: [
        { id: 1, condition: "The policy is applicable only for qualified Channel Partners under the PS Group Incentive Program." },
        { id: 2, condition: "Only valid bills/invoices from recognised digital advertising platforms (Google, Meta, LinkedIn, YouTube, Real Estate portals, etc.) will be considered as Proof of Spend." },
        { id: 3, condition: "Screenshots without official billing will not be accepted." },
        { id: 4, condition: "Reimbursements will be released on a quarter-on-quarter basis, subject to achievement verification and bill submission." },
        { id: 5, condition: "The reimbursement percentage is directly linked to the Channel Partner's achieved incentive slab for that quarter." },
        { id: 6, condition: "Reimbursements will not exceed the maximum cap per segment, regardless of actual spend." },
        { id: 7, condition: "The reimbursement is non-transferable and cannot be claimed by third-party vendors or agencies directly." },
        { id: 8, condition: "PS Group reserves the right to audit submitted bills and campaign proofs before processing reimbursement." },
        { id: 9, condition: "Any falsification of spends, duplicate billing or non-compliance will lead to disqualification from the reimbursement program." },
        { id: 10, condition: "PS Group reserves the right to revise, amend or withdraw the policy at its sole discretion." },
      ],
      disclaimer: "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion. PS Group reserves the right to modify/amend/withdraw the Programme terms and benefits. Participation implies acceptance of these terms and waiver of claims against PS Group.",
      contactInfo: { website: "www.psgroup.in", email: "incentives@psgroup.in" },
    },

    Q4: {
      programTitle: "Q4 Incentive Program",
      programSubtitle: "Digital Reimbursement Initiative",
      period: "Q4 (January to March 2026)",
      tagline: "BONDED BY TRUST. RISING TOGETHER.",
      welcomeMessage:
        "As we step into 2026, we look forward to building on the strong momentum that we have created together. Your continued trust, commitment, and performance have been instrumental in driving our shared success.",
      programHighlight:
        "Building on the successful rollout of our Quarterly Incentive Program and Digital Reimbursement Initiative, we are extending and strengthening this benefit for Q4, from January to March 2026.",
      additionalBenefit:
        "This benefit is over and above your existing Channel Partner Incentive Slabs.",
      pdfKey: "Q4",
      segments: [
        {
          id: "upcoming_projects",
          name: "Upcoming Projects",
          projects: { ongoing: ["The Balmoral (Pretoria Street)", "Sansara Prive"] },
          digitalLimit: null,
          currency: "INR",
          gradient: ["#173B7A", "#2459B6"],
          textLight: true,
          slabs: [
            { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 2, units: "3-5 units", payoutPercentage: 2.5, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
            { tier: 3, units: "6 & above", payoutPercentage: 3.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
          ],
          executiveIncentive: null,
        },
        {
          id: "ps_logistics_park",
          name: "PS Logistics Park",
          note: "Considered as a separate Segment",
          projects: { newLaunch: ["PS Logistics Park"] },
          digitalLimit: 300000,
          currency: "INR",
          measurementUnit: "sq.ft.",
          gradient: ["#1a1a2e", "#16213e"],
          textLight: true,
          slabs: [
            { tier: 1, area: "Upto 20000 sq.ft.", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 60000 },
            { tier: 2, area: "20001–35000 sq.ft.", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 150000 },
            { tier: 3, area: "35001–50000 sq.ft.", payoutPercentage: 3.0, reimbursementPercentage: 80, reimbursementAmount: 240000 },
            { tier: 4, area: "50001 sq.ft. & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 300000 },
          ],
          executiveIncentive: { amount: 25000 },
        },
        {
          id: "premium",
          name: "Premium Segment",
          projects: { ongoing: ["Jade Grove"] },
          digitalLimit: 300000,
          currency: "INR",
          gradient: ["#EFE6D8", "#E7D8BF"],
          textLight: false,
          slabs: [
            { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 60000 },
            { tier: 2, units: "3-4 units", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 150000 },
            { tier: 3, units: "5-6 units", payoutPercentage: 3.0, reimbursementPercentage: 80, reimbursementAmount: 240000 },
            { tier: 4, units: "7 & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 300000 },
          ],
          executiveIncentive: { amount: 15000 },
        },
        {
          id: "luxury",
          name: "Luxury Segment",
          projects: { ongoing: ["Sansara", "Quintessa"] },
          digitalLimit: 500000,
          currency: "INR",
          gradient: ["#ECECEC", "#E3E3E3"],
          textLight: false,
          slabs: [
            { tier: 1, units: "1 unit", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 100000 },
            { tier: 2, units: "2-4 units", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 250000 },
            { tier: 3, units: "5 & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 500000 },
          ],
          executiveIncentive: { amount: 25000 },
        },
        {
          id: "ultra_luxury",
          name: "Ultra-Luxury Segment",
          projects: { ongoing: ["Avyana"] },
          digitalLimit: 700000,
          currency: "INR",
          gradient: ["#F9E8D6", "#F3D8BC"],
          textLight: false,
          slabs: [
            { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 140000 },
            { tier: 2, units: "3-4 units", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 350000 },
            { tier: 3, units: "5 & above", payoutPercentage: 3.0, reimbursementPercentage: 100, reimbursementAmount: 700000 },
          ],
          executiveIncentive: { amount: 40000 },
        },
        {
          id: "ready_to_move",
          name: "Ready to Move In Projects",
          projects: {
            readyToMove: ["One10 (Phase II)", "One10 (Tower 11)", "Montage", "Abacus", "The Reserve", "Navyom", "Vaanya", "Antares", "The Volt", "The Dominion"],
          },
          digitalLimit: 500000,
          currency: "INR",
          gradient: ["#1C3A1C", "#2D5A2D"],
          textLight: true,
          slabs: [
            { tier: 1, units: "1 unit", payoutPercentage: 2.5, reimbursementPercentage: 20, reimbursementAmount: 100000 },
            { tier: 2, units: "2 units", payoutPercentage: 3.0, reimbursementPercentage: 50, reimbursementAmount: 250000 },
            { tier: 3, units: "3 & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 500000 },
          ],
          executiveIncentive: { amount: 50000 },
        },
      ],
      annualOperatingPlan: [],
      termsAndConditions: [
        { id: 1, condition: "The policy is applicable only for qualified Channel Partners under the PS Group Incentive Program." },
        { id: 2, condition: "Only valid bills/invoices from recognised digital advertising platforms (Google, Meta, LinkedIn, YouTube, Real Estate portals, etc.) will be considered as Proof of Spend." },
        { id: 3, condition: "Screenshots without official billing will not be accepted." },
        { id: 4, condition: "Reimbursements will be released on a quarter-on-quarter basis, subject to achievement verification and bill submission." },
        { id: 5, condition: "The reimbursement percentage is directly linked to the Channel Partner's achieved incentive slab for that quarter." },
        { id: 6, condition: "Reimbursements will not exceed the maximum cap per segment, regardless of actual spend." },
        { id: 7, condition: "PS Group reserves the right to revise, amend or withdraw the policy at its sole discretion." },
      ],
      disclaimer: "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion. Participation implies acceptance of these terms and waiver of claims against PS Group.",
      contactInfo: { website: "www.psgroup.in", email: "incentives@psgroup.in" },
    },
  },
};

export const getSchemeData = (fiscalYear, quarter) => {
  const yearData = SCHEMES_BY_PERIOD[fiscalYear];
  if (!yearData) return null;
  return yearData[quarter] || null;
};

export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null || amount === "NA" || amount === "N/A" || isNaN(amount)) return "N/A";
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`;
  return `₹${amount}`;
};








// --------------------------------------------------------------------------------------------------------------------------------------------
// ye last code tha 



/**
 * SCHEMES CONFIGURATION - Quarter-based Structure
 * Fiscal Year: Q1 Apr-Jun | Q2 Jul-Sep | Q3 Oct-Dec | Q4 Jan-Mar
 */

// import Q1PDF from "../assets/schemes/Q1_Incentive_Program.pdf";
// import Q2PDF from "../assets/schemes/Q2_Incentive_Program.pdf";
// import Q3PDF from "../assets/schemes/Q3_Incentive_Program.pdf";
// import Q4PDF from "../assets/schemes/Q4_Incentive_Program.pdf";

// // ============================================
// // 🔧 FIXED: getCurrentFiscalPeriod
// // ============================================
// export const getCurrentFiscalPeriod = () => {
//   const now = new Date();
//   const month = now.getMonth() + 1;
//   const year = now.getFullYear();
//   let fiscalYear, quarter;

//   if (month >= 4 && month <= 6) {
//     quarter = "Q1";
//     // FIX: Return 2025-26 instead of 2026-27
//     // Because config only has 2025-26 data
//     fiscalYear = "2025-26";
//   } else if (month >= 7 && month <= 9) {
//     quarter = "Q2";
//     fiscalYear = "2025-26";
//   } else if (month >= 10 && month <= 12) {
//     quarter = "Q3";
//     fiscalYear = "2025-26";
//   } else {
//     quarter = "Q4";
//     // For Jan-Mar, we're in previous fiscal year
//     // E.g., Jan 2026 = Q4 of 2025-26
//     fiscalYear = "2025-26";
//   }
//   return { fiscalYear, quarter };
// };

// export const AVAILABLE_YEARS = ["2025-26"];

// export const AVAILABLE_QUARTERS = [
//   { id: "Q1", label: "Q1 (Apr – Jun)" },
//   { id: "Q2", label: "Q2 (Jul – Sep)" },
//   { id: "Q3", label: "Q3 (Oct – Dec)" },
//   { id: "Q4", label: "Q4 (Jan – Mar)" },
// ];

// // PDF paths
// export const PDF_PATHS = {
//   Q1: Q1PDF,
//   Q2: Q2PDF,
//   Q3: Q3PDF,
//   Q4: Q4PDF,
// };

// // ============================================
// // SCHEMES DATA (unchanged)
// // ============================================
// export const SCHEMES_BY_PERIOD = {
//   "2025-26": {
//     Q1: {
//       programTitle: "Q1 Incentive Program",
//       period: "1st March – 30th June 2025",
//       tagline: "BUILT ON TRUST. RISING WITH YOU.",
//       welcomeMessage:
//         "At PS Group, we have always believed that success is never a solo journey. It is built on trust, strengthened by commitment and nurtured through the decades-long partnerships we deeply cherish.",
//       programHighlight:
//         "As we step into an exciting new phase of growth, we are thrilled to share that we are launching over 15 Million sq.ft. of new developments this year.",
//       additionalBenefit:
//         "Exclusive channel partner incentives designed to reward your dedication.",
//       pdfKey: "Q1",
//       segments: [
//         {
//           id: "premium",
//           name: "Premium Segment Projects",
//           description: "Starting value up to ₹2.5 Cr.",
//           projects: {
//             readyToMove: ["The 102", "One 10", "Jiva", "Montage", "Abacus"],
//             ongoing: ["Jade Grove", "The Dominion"],
//           },
//           digitalLimit: null,
//           currency: "INR",
//           gradient: ["#173B7A", "#2459B6"],
//           textLight: true,
//           slabs: [
//             { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 2, units: "3-4 units", payoutPercentage: 2.25, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 3, units: "5-6 units", payoutPercentage: 2.5, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 4, units: "7-8 units", payoutPercentage: 2.75, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 5, units: "9-10 units", payoutPercentage: 3.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 6, units: "11-14 units", payoutPercentage: 3.5, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 7, units: "15 & above", payoutPercentage: 4.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//           ],
//           executiveIncentive: { amount: 15000 },
//         },
//         {
//           id: "luxury",
//           name: "Luxury Segment Projects",
//           description: "Starting value ₹2.5 Cr – ₹6 Cr.",
//           projects: {
//             readyToMove: ["Vyom"],
//             ongoing: ["Onelo (Tower 11)", "Vaanya", "Navyom", "Sansara", "Quintessa"],
//           },
//           digitalLimit: null,
//           currency: "INR",
//           gradient: ["#EFE6D8", "#E7D8BF"],
//           textLight: false,
//           slabs: [
//             { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 2, units: "3-5 units", payoutPercentage: 2.5, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 3, units: "6-8 units", payoutPercentage: 3.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 4, units: "9 & above", payoutPercentage: 3.5, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//           ],
//           executiveIncentive: { amount: 25000 },
//         },
//         {
//           id: "ultra_luxury",
//           name: "Ultra-Luxury Segment Projects",
//           description: "Starting value ₹6 Cr and above.",
//           projects: {
//             readyToMove: ["The Reserve", "Anassa", "Aurus", "Esmeralda"],
//             ongoing: ["Antares", "Avyana"],
//           },
//           digitalLimit: null,
//           currency: "INR",
//           gradient: ["#ECECEC", "#E3E3E3"],
//           textLight: false,
//           slabs: [
//             { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 2, units: "3-4 units", payoutPercentage: 2.25, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 3, units: "5-7 units", payoutPercentage: 2.5, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 4, units: "8 & above", payoutPercentage: 3.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//           ],
//           executiveIncentive: { amount: 40000 },
//         },
//       ],
//       annualOperatingPlan: [
//         { range: "30 Cr. – 50 Cr.", payout: 0.15 },
//         { range: "50 Cr. – 70 Cr.", payout: 0.30 },
//         { range: "70 Cr. – 90 Cr.", payout: 0.50 },
//         { range: "90 Cr. – 110 Cr.", payout: 0.70 },
//         { range: "110 Cr. – 120 Cr.", payout: 0.90 },
//         { range: "120 Cr. and above", payout: 1.00 },
//       ],
//       termsAndConditions: [
//         { id: 1, condition: "The above incentives are valid from 1st March – 30th June 2025." },
//         { id: 2, condition: "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion." },
//         { id: 3, condition: "PS Group reserves the right to modify/amend/withdraw the Programme terms and benefits." },
//         { id: 4, condition: "Participation implies acceptance of these terms and waiver of claims against PS Group." },
//       ],
//       disclaimer: "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion. PS Group reserves the right to modify/amend/withdraw the Programme terms and benefits.",
//       contactInfo: { website: "www.psgroup.in", email: "NA" },
//     },

//     Q2: {
//       programTitle: "Q2 Incentive Program",
//       period: "July to September, 2025",
//       tagline: "BUILT ON TRUST. RISING WITH YOU.",
//       welcomeMessage:
//         "The outstanding response to our last Incentive Program is a testament to the strength of our partnership. Your commitment and collaboration have played a vital role in our growth.",
//       programHighlight:
//         "We are excited to introduce our newest offering – PS Logistics Park, adding another dynamic asset to our diverse and growing portfolio.",
//       additionalBenefit:
//         "Executive incentive will be applicable on each unit sold, regardless of slab qualification.",
//       pdfKey: "Q2",
//       segments: [
//         {
//           id: "premium",
//           name: "Premium Segment",
//           projects: { ongoing: ["Jade Grove", "One10 (Tower 11)", "Vaanya"] },
//           digitalLimit: null,
//           currency: "INR",
//           gradient: ["#173B7A", "#2459B6"],
//           textLight: true,
//           slabs: [
//             { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 2, units: "3-5 units", payoutPercentage: 2.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 3, units: "6-8 units", payoutPercentage: 3.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 4, units: "9-11 units", payoutPercentage: 3.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 5, units: "12 & above", payoutPercentage: 4.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//           ],
//           executiveIncentive: { amount: 15000 },
//         },
//         {
//           id: "luxury",
//           name: "Luxury Segment",
//           projects: { ongoing: ["Sansara"] },
//           digitalLimit: null,
//           currency: "INR",
//           gradient: ["#EFE6D8", "#E7D8BF"],
//           textLight: false,
//           slabs: [
//             { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 2, units: "3-5 units", payoutPercentage: 2.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 3, units: "6-8 units", payoutPercentage: 3.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 4, units: "9 & above", payoutPercentage: 3.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//           ],
//           executiveIncentive: { amount: 25000 },
//         },
//         {
//           id: "ultra_luxury",
//           name: "Ultra-Luxury Segment",
//           projects: { ongoing: ["Antares", "Avyana", "Quintessa"] },
//           digitalLimit: null,
//           currency: "INR",
//           gradient: ["#ECECEC", "#E3E3E3"],
//           textLight: false,
//           slabs: [
//             { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 2, units: "3-5 units", payoutPercentage: 3.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 3, units: "6 & above", payoutPercentage: 3.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//           ],
//           executiveIncentive: { amount: 40000 },
//         },
//         {
//           id: "ready_to_move",
//           name: "Ready to Move In Segment",
//           projects: {
//             readyToMove: ["One 10 (Ph I & II)", "Jiva Homes", "Montage", "Abacus", "The Reserve", "Aurus", "Vyom", "Navyom", "The Volt", "The Dominion"],
//           },
//           digitalLimit: null,
//           currency: "INR",
//           gradient: ["#F9E8D6", "#F9E8D6"],
//           textLight: false,
//           slabs: [
//             { tier: 1, units: "1 unit", payoutPercentage: 2.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 2, units: "2 units", payoutPercentage: 3.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 3, units: "3 units", payoutPercentage: 3.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 4, units: "4 & above", payoutPercentage: 4.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//           ],
//           executiveIncentive: { amount: 50000 },
//         },
//         {
//           id: "ps_logistics_park",
//           name: "PS Logistics Park",
//           badge: "NEW LAUNCH",
//           note: "1.8 Million sq.ft. on Kona Expressway",
//           projects: { newLaunch: ["PS Logistic Park"] },
//           digitalLimit: null,
//           currency: "INR",
//           measurementUnit: "sq.ft.",
//           gradient: ["#1a1a2e", "#16213e"],
//           textLight: true,
//           slabs: [
//             { tier: 1, area: "Upto 35000 sq.ft.", payoutPercentage: 2.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 2, area: "35001–70000 sq.ft.", payoutPercentage: 2.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 3, area: "70001–105000 sq.ft.", payoutPercentage: 3.0, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//             { tier: 4, area: "105001 sq.ft. & above", payoutPercentage: 3.5, reimbursementPercentage: "N/A", reimbursementAmount: "N/A" },
//           ],
//           executiveIncentive: { amount: 25000 },
//         },
//       ],
//       annualOperatingPlan: [
//         { range: "30 Cr. – 50 Cr.", payout: 0.15 },
//         { range: "50 Cr. – 70 Cr.", payout: 0.30 },
//         { range: "70 Cr. – 90 Cr.", payout: 0.50 },
//         { range: "90 Cr. – 110 Cr.", payout: 0.70 },
//         { range: "110 Cr. – 120 Cr.", payout: 0.90 },
//         { range: "120 Cr. and above", payout: 1.00 },
//       ],
//       termsAndConditions: [
//         { id: 1, condition: "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion." },
//         { id: 2, condition: "PS Group reserves the right to modify/amend/withdraw the Programme terms and benefits." },
//         { id: 3, condition: "Participation implies acceptance of these terms and waiver of claims against PS Group." },
//         { id: 4, condition: "Executive incentive will be applicable on each unit sold, regardless of slab qualification." },
//       ],
//       disclaimer: "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion.",
//       contactInfo: { website: "www.psgroup.in", email: "N/A" },
//     },

//     Q3: {
//       programTitle: "Q3 Incentive Program",
//       programSubtitle: "Channel Partner Digital Expenses Reimbursement Policy",
//       period: "Q3 (October to December 2025)",
//       tagline: "ONWARD. UPWARD. TOGETHER.",
//       welcomeMessage:
//         "The success of our ongoing Incentive Program reflects the power of our collaboration. Your commitment and trust have been key drivers of our shared success.",
//       programHighlight:
//         "We're thrilled to roll out a brand-new inclusion for Q3 — the Channel Partner Digital Expenses Reimbursement Policy, live from October to December 2025!",
//       additionalBenefit:
//         "And here's the best part — this is over and above your existing Channel Partner Incentive Slabs.",
//       pdfKey: "Q3",
//       segments: [
//         {
//           id: "premium",
//           name: "Premium Segment",
//           projects: { ongoing: ["Vaanya", "Jade Grove"] },
//           digitalLimit: 300000,
//           currency: "INR",
//           gradient: ["#173B7A", "#2459B6"],
//           textLight: true,
//           slabs: [
//             { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 60000 },
//             { tier: 2, units: "3-4 units", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 150000 },
//             { tier: 3, units: "5-6 units", payoutPercentage: 3.0, reimbursementPercentage: 80, reimbursementAmount: 240000 },
//             { tier: 4, units: "7 & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 300000 },
//           ],
//           executiveIncentive: { amount: 15000 },
//         },
//         {
//           id: "luxury",
//           name: "Luxury Segment",
//           projects: { ongoing: ["Sansara"] },
//           digitalLimit: 500000,
//           currency: "INR",
//           gradient: ["#EFE6D8", "#E7D8BF"],
//           textLight: false,
//           slabs: [
//             { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 100000 },
//             { tier: 2, units: "3-4 units", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 250000 },
//             { tier: 3, units: "5-6 units", payoutPercentage: 3.0, reimbursementPercentage: 80, reimbursementAmount: 400000 },
//             { tier: 4, units: "7 & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 500000 },
//           ],
//           executiveIncentive: { amount: 25000 },
//         },
//         {
//           id: "ultra_luxury",
//           name: "Ultra-Luxury Segment",
//           projects: { ongoing: ["Antares", "Avyana", "Quintessa"] },
//           digitalLimit: 700000,
//           currency: "INR",
//           gradient: ["#ECECEC", "#E3E3E3"],
//           textLight: false,
//           slabs: [
//             { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 140000 },
//             { tier: 2, units: "3-5 units", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 350000 },
//             { tier: 3, units: "6 & above", payoutPercentage: 3.0, reimbursementPercentage: 100, reimbursementAmount: 700000 },
//           ],
//           executiveIncentive: { amount: 40000 },
//         },
//         {
//           id: "ready_to_move",
//           name: "Ready to Move In Segment",
//           projects: {
//             readyToMove: ["One10 (Phase II)", "One10 (Tower 11)", "Montage", "Abacus", "The Reserve", "Navyom", "The Volt", "The Dominion"],
//           },
//           digitalLimit: 500000,
//           currency: "INR",
//           gradient: ["#F9E8D6", "#F9E8D6"],
//           textLight: false,
//           slabs: [
//             { tier: 1, units: "1 unit", payoutPercentage: 2.5, reimbursementPercentage: 20, reimbursementAmount: 100000 },
//             { tier: 2, units: "2 units", payoutPercentage: 3.0, reimbursementPercentage: 50, reimbursementAmount: 250000 },
//             { tier: 3, units: "3 & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 500000 },
//           ],
//           executiveIncentive: { amount: 50000 },
//         },
//         {
//           id: "ps_logistics_park",
//           name: "PS Logistics Park",
//           badge: "NEW LAUNCH",
//           note: "Considered as a separate Segment",
//           projects: { newLaunch: ["PS Logistic Park"] },
//           digitalLimit: 300000,
//           currency: "INR",
//           measurementUnit: "sq.ft.",
//           gradient: ["#1a1a2e", "#16213e"],
//           textLight: true,
//           slabs: [
//             { tier: 1, area: "Upto 25000 sq.ft.", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 60000 },
//             { tier: 2, area: "25001–60000 sq.ft.", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 150000 },
//             { tier: 3, area: "60001–100000 sq.ft.", payoutPercentage: 3.0, reimbursementPercentage: 80, reimbursementAmount: 240000 },
//             { tier: 4, area: "100001 sq.ft. & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 300000 },
//           ],
//           executiveIncentive: { amount: 25000 },
//         },
//       ],
//       annualOperatingPlan: [
//         { range: "30 Cr. – 50 Cr.", payout: 0.15 },
//         { range: "50.01 Cr. – 70 Cr.", payout: 0.30 },
//         { range: "70.01 Cr. – 90 Cr.", payout: 0.50 },
//         { range: "90.01 Cr. – 110 Cr.", payout: 0.70 },
//         { range: "110.01 Cr. – 120 Cr.", payout: 0.90 },
//         { range: "120.01 Cr. and above", payout: 1.00 },
//       ],
//       termsAndConditions: [
//         { id: 1, condition: "The policy is applicable only for qualified Channel Partners under the PS Group Incentive Program." },
//         { id: 2, condition: "Only valid bills/invoices from recognised digital advertising platforms (Google, Meta, LinkedIn, YouTube, Real Estate portals, etc.) will be considered as Proof of Spend." },
//         { id: 3, condition: "Screenshots without official billing will not be accepted." },
//         { id: 4, condition: "Reimbursements will be released on a quarter-on-quarter basis, subject to achievement verification and bill submission." },
//         { id: 5, condition: "The reimbursement percentage is directly linked to the Channel Partner's achieved incentive slab for that quarter." },
//         { id: 6, condition: "Reimbursements will not exceed the maximum cap per segment, regardless of actual spend." },
//         { id: 7, condition: "The reimbursement is non-transferable and cannot be claimed by third-party vendors or agencies directly." },
//         { id: 8, condition: "PS Group reserves the right to audit submitted bills and campaign proofs before processing reimbursement." },
//         { id: 9, condition: "Any falsification of spends, duplicate billing or non-compliance will lead to disqualification from the reimbursement program." },
//         { id: 10, condition: "PS Group reserves the right to revise, amend or withdraw the policy at its sole discretion." },
//       ],
//       disclaimer: "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion. PS Group reserves the right to modify/amend/withdraw the Programme terms and benefits. Participation implies acceptance of these terms and waiver of claims against PS Group.",
//       contactInfo: { website: "www.psgroup.in", email: "incentives@psgroup.in" },
//     },

//     Q4: {
//       programTitle: "Q4 Incentive Program",
//       programSubtitle: "Digital Reimbursement Initiative",
//       period: "Q4 (January to March 2026)",
//       tagline: "BONDED BY TRUST. RISING TOGETHER.",
//       welcomeMessage:
//         "As we step into 2026, we look forward to building on the strong momentum that we have created together. Your continued trust, commitment, and performance have been instrumental in driving our shared success.",
//       programHighlight:
//         "Building on the successful rollout of our Quarterly Incentive Program and Digital Reimbursement Initiative, we are extending and strengthening this benefit for Q4, from January to March 2026.",
//       additionalBenefit:
//         "This benefit is over and above your existing Channel Partner Incentive Slabs.",
//       pdfKey: "Q4",
//       segments: [
//         {
//           id: "upcoming_projects",
//           name: "Upcoming Projects",
//           projects: { ongoing: ["The Balmoral (Pretoria Street)", "Sansara Prive"] },
//           digitalLimit: null,
//           currency: "INR",
//           gradient: ["#173B7A", "#2459B6"],
//           textLight: true,
//           slabs: [
//             { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 2, units: "3-5 units", payoutPercentage: 2.5, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//             { tier: 3, units: "6 & above", payoutPercentage: 3.0, reimbursementPercentage: "NA", reimbursementAmount: "NA" },
//           ],
//           executiveIncentive: null,
//         },
//         {
//           id: "ps_logistics_park",
//           name: "PS Logistics Park",
//           note: "Considered as a separate Segment",
//           projects: { newLaunch: ["PS Logistics Park"] },
//           digitalLimit: 300000,
//           currency: "INR",
//           measurementUnit: "sq.ft.",
//           gradient: ["#1a1a2e", "#16213e"],
//           textLight: true,
//           slabs: [
//             { tier: 1, area: "Upto 20000 sq.ft.", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 60000 },
//             { tier: 2, area: "20001–35000 sq.ft.", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 150000 },
//             { tier: 3, area: "35001–50000 sq.ft.", payoutPercentage: 3.0, reimbursementPercentage: 80, reimbursementAmount: 240000 },
//             { tier: 4, area: "50001 sq.ft. & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 300000 },
//           ],
//           executiveIncentive: { amount: 25000 },
//         },
//         {
//           id: "premium",
//           name: "Premium Segment",
//           projects: { ongoing: ["Jade Grove"] },
//           digitalLimit: 300000,
//           currency: "INR",
//           gradient: ["#EFE6D8", "#E7D8BF"],
//           textLight: false,
//           slabs: [
//             { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 60000 },
//             { tier: 2, units: "3-4 units", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 150000 },
//             { tier: 3, units: "5-6 units", payoutPercentage: 3.0, reimbursementPercentage: 80, reimbursementAmount: 240000 },
//             { tier: 4, units: "7 & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 300000 },
//           ],
//           executiveIncentive: { amount: 15000 },
//         },
//         {
//           id: "luxury",
//           name: "Luxury Segment",
//           projects: { ongoing: ["Sansara", "Quintessa"] },
//           digitalLimit: 500000,
//           currency: "INR",
//           gradient: ["#ECECEC", "#E3E3E3"],
//           textLight: false,
//           slabs: [
//             { tier: 1, units: "1 unit", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 100000 },
//             { tier: 2, units: "2-4 units", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 250000 },
//             { tier: 3, units: "5 & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 500000 },
//           ],
//           executiveIncentive: { amount: 25000 },
//         },
//         {
//           id: "ultra_luxury",
//           name: "Ultra-Luxury Segment",
//           projects: { ongoing: ["Avyana"] },
//           digitalLimit: 700000,
//           currency: "INR",
//           gradient: ["#F9E8D6", "#F3D8BC"],
//           textLight: false,
//           slabs: [
//             { tier: 1, units: "1-2 units", payoutPercentage: 2.0, reimbursementPercentage: 20, reimbursementAmount: 140000 },
//             { tier: 2, units: "3-4 units", payoutPercentage: 2.5, reimbursementPercentage: 50, reimbursementAmount: 350000 },
//             { tier: 3, units: "5 & above", payoutPercentage: 3.0, reimbursementPercentage: 100, reimbursementAmount: 700000 },
//           ],
//           executiveIncentive: { amount: 40000 },
//         },
//         {
//           id: "ready_to_move",
//           name: "Ready to Move In Projects",
//           projects: {
//             readyToMove: ["One10 (Phase II)", "One10 (Tower 11)", "Montage", "Abacus", "The Reserve", "Navyom", "Vaanya", "Antares", "The Volt", "The Dominion"],
//           },
//           digitalLimit: 500000,
//           currency: "INR",
//           gradient: ["#1C3A1C", "#2D5A2D"],
//           textLight: true,
//           slabs: [
//             { tier: 1, units: "1 unit", payoutPercentage: 2.5, reimbursementPercentage: 20, reimbursementAmount: 100000 },
//             { tier: 2, units: "2 units", payoutPercentage: 3.0, reimbursementPercentage: 50, reimbursementAmount: 250000 },
//             { tier: 3, units: "3 & above", payoutPercentage: 3.5, reimbursementPercentage: 100, reimbursementAmount: 500000 },
//           ],
//           executiveIncentive: { amount: 50000 },
//         },
//       ],
//       annualOperatingPlan: [],
//       termsAndConditions: [
//         { id: 1, condition: "The policy is applicable only for qualified Channel Partners under the PS Group Incentive Program." },
//         { id: 2, condition: "Only valid bills/invoices from recognised digital advertising platforms (Google, Meta, LinkedIn, YouTube, Real Estate portals, etc.) will be considered as Proof of Spend." },
//         { id: 3, condition: "Screenshots without official billing will not be accepted." },
//         { id: 4, condition: "Reimbursements will be released on a quarter-on-quarter basis, subject to achievement verification and bill submission." },
//         { id: 5, condition: "The reimbursement percentage is directly linked to the Channel Partner's achieved incentive slab for that quarter." },
//         { id: 6, condition: "Reimbursements will not exceed the maximum cap per segment, regardless of actual spend." },
//         { id: 7, condition: "PS Group reserves the right to revise, amend or withdraw the policy at its sole discretion." },
//       ],
//       disclaimer: "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion. Participation implies acceptance of these terms and waiver of claims against PS Group.",
//       contactInfo: { website: "www.psgroup.in", email: "incentives@psgroup.in" },
//     },
//   },
// };

// export const getSchemeData = (fiscalYear, quarter) => {
//   const yearData = SCHEMES_BY_PERIOD[fiscalYear];
//   if (!yearData) return null;
//   return yearData[quarter] || null;
// };

// export const formatCurrency = (amount) => {
//   if (amount === undefined || amount === null || amount === "NA" || amount === "N/A" || isNaN(amount)) return "N/A";
//   if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
//   if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
//   if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`;
//   return `₹${amount}`;
// };




// -------------First CODE1 -----------------
/**
 * EXPECTED API RESPONSE STRUCTURE FOR INCENTIVE CALCULATOR
 *
 * POST /api/calculate-incentive
 *
 * Request Body:
 * {
 *   "segment_id": "premium_segment",
 *   "units_or_area": 5,
 *   "sales_value": 50000000,
 *   "digital_spend": 100000,
 *   "user_id": "CP2025001"
 * }
 *
 * Response:
 * {
 *   "success": true,
 *   "data": {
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
 *       "units": 5,
 *       "salesValue": 50000000,
 *       "digitalSpend": 100000
 *     },
 *     "metadata": {
 *       "calculatedAt": "2025-01-09T10:30:00Z",
 *       "programPeriod": "Q3 (Oct to Dec 2025)",
 *       "currency": "INR"
 *     }
 *   },
 *   "message": "Incentive calculated successfully"
 * }
 *
 * Error Response:
 * {
 *   "success": false,
 *   "error": {
 *     "code": "INVALID_INPUT",
 *     "message": "Sales value must be greater than zero"
 *   }
 * }
 */

// export const SCHEMES_DATA = {
//   success: true,
//   data: {
//     programTitle: "Q3 Incentive Program",
//     programSubtitle: "Channel Partner Digital Expenses Reimbursement Policy",
//     period: "Q3 (October to December 2025)",
//     tagline: "ONWARD. TOGETHER. UPWARD.",
//     welcomeMessage:
//       "The success of our ongoing Incentive Program reflects the power of our collaboration. Your commitment and trust have been key drivers of our shared success.",
//     programHighlight:
//       "We're thrilled to roll out a brand-new inclusion for Q3 — the Channel Partner Digital Expenses Reimbursement Policy, live from October to December 2025!",
//     additionalBenefit:
//       "And here's the best part — this is over and above your existing Channel Partner Incentive Slabs.",
//     segments: [
//       {
//         id: "premium_segment",
//         name: "Premium Segment",
//         projects: {
//           ongoing: ["Vaanya", "Jade Grove"],
//         },
//         digitalLimit: 300000,
//         currency: "INR",
//         gradient: ["#173B7A", "#2459B6"],
//         icon: "🏢",
//         slabs: [
//           {
//             tier: 1,
//             units: "1-2 units",
//             payoutPercentage: 2.0,
//             reimbursementPercentage: 20,
//             reimbursementAmount: 60000,
//             description: "Upto 20% reimbursement",
//           },
//           {
//             tier: 2,
//             units: "3-4 units",
//             payoutPercentage: 2.5,
//             reimbursementPercentage: 50,
//             reimbursementAmount: 150000,
//             description: "Upto 50% reimbursement",
//           },
//           {
//             tier: 3,
//             units: "5-6 units",
//             payoutPercentage: 3.0,
//             reimbursementPercentage: 80,
//             reimbursementAmount: 240000,
//             description: "Upto 80% reimbursement",
//           },
//           {
//             tier: 4,
//             units: "7 & above units",
//             payoutPercentage: 3.5,
//             reimbursementPercentage: 100,
//             reimbursementAmount: 300000,
//             description: "Upto 100% reimbursement",
//             example:
//               "For bookings of 7 & above units, along with a 3.5% payout, you will be eligible for a 100% reimbursement of the digital marketing spend, based on actuals, subject to a maximum cap of INR 3 lakhs, whichever is lower.",
//           },
//         ],
//         executiveIncentive: {
//           amount: 15000,
//           perUnit: true,
//           description: "INR 15,000 per unit",
//         },
//       },
//       {
//         id: "luxury_segment",
//         name: "Luxury Segment",
//         projects: {
//           ongoing: ["Sansara"],
//         },
//         digitalLimit: 500000,
//         currency: "INR",
//         gradient: ["#EFE6D8", "#E7D8BF"],
//         icon: "💎",
//         slabs: [
//           {
//             tier: 1,
//             units: "1-2 units",
//             payoutPercentage: 2.0,
//             reimbursementPercentage: 20,
//             reimbursementAmount: 100000,
//             description: "Upto 20% reimbursement",
//           },
//           {
//             tier: 2,
//             units: "3-4 units",
//             payoutPercentage: 2.5,
//             reimbursementPercentage: 50,
//             reimbursementAmount: 250000,
//             description: "Upto 50% reimbursement",
//           },
//           {
//             tier: 3,
//             units: "5-6 units",
//             payoutPercentage: 3.0,
//             reimbursementPercentage: 80,
//             reimbursementAmount: 400000,
//             description: "Upto 80% reimbursement",
//           },
//           {
//             tier: 4,
//             units: "7 & above units",
//             payoutPercentage: 3.5,
//             reimbursementPercentage: 100,
//             reimbursementAmount: 500000,
//             description: "Upto 100% reimbursement",
//             example:
//               "For bookings of 7 & above units, along with a 3.5% payout, you will be eligible for a 100% reimbursement of the digital marketing spend, based on actuals, subject to a maximum cap of INR 5 lakhs, whichever is lower.",
//           },
//         ],
//         executiveIncentive: {
//           amount: 25000,
//           perUnit: true,
//           description: "INR 25,000 per unit",
//         },
//       },
//       {
//         id: "ultra_luxury_segment",
//         name: "Ultra-Luxury Segment",
//         projects: {
//           ongoing: ["Antares", "Avyana", "Quintessa"],
//         },
//         digitalLimit: 700000,
//         currency: "INR",
//         gradient: ["#ECECEC", "#E3E3E3"],
//         icon: "👑",
//         slabs: [
//           {
//             tier: 1,
//             units: "1-2 units",
//             payoutPercentage: 2.0,
//             reimbursementPercentage: 20,
//             reimbursementAmount: 140000,
//             description: "Upto 20% reimbursement",
//           },
//           {
//             tier: 2,
//             units: "3-5 units",
//             payoutPercentage: 2.5,
//             reimbursementPercentage: 50,
//             reimbursementAmount: 350000,
//             description: "Upto 50% reimbursement",
//           },
//           {
//             tier: 3,
//             units: "6 & above units",
//             payoutPercentage: 3.0,
//             reimbursementPercentage: 100,
//             reimbursementAmount: 700000,
//             description: "Upto 100% reimbursement",
//             example:
//               "For bookings of 6 & above units, along with a 3% payout, you will be eligible for a 100% reimbursement of the digital marketing spend, based on actuals, subject to a maximum cap of INR 7 lakhs, whichever is lower.",
//           },
//         ],
//         executiveIncentive: {
//           amount: 40000,
//           perUnit: true,
//           description: "INR 40,000 per unit",
//         },
//       },
//       {
//         id: "ready_to_move_segment",
//         name: "Ready to Move In Segment",
//         projects: {
//           readyToMove: [
//             "One10 (Phase II)",
//             "One10 (Tower 11)",
//             "Montage",
//             "Abacus",
//             "The Reserve",
//             "Navyom",
//             "The Volt",
//             "The Dominion",
//           ],
//         },
//         digitalLimit: 500000,
//         currency: "INR",
//         gradient: ["#F9E8D6", "#F9E8D6"],
//         icon: "🏡",
//         slabs: [
//           {
//             tier: 1,
//             units: "1 unit",
//             payoutPercentage: 2.5,
//             reimbursementPercentage: 20,
//             reimbursementAmount: 100000,
//             description: "Upto 20% reimbursement",
//           },
//           {
//             tier: 2,
//             units: "2 units",
//             payoutPercentage: 3.0,
//             reimbursementPercentage: 50,
//             reimbursementAmount: 250000,
//             description: "Upto 50% reimbursement",
//           },
//           {
//             tier: 3,
//             units: "3 & above units",
//             payoutPercentage: 3.5,
//             reimbursementPercentage: 100,
//             reimbursementAmount: 500000,
//             description: "Upto 100% reimbursement",
//             example:
//               "For bookings of 3 & above units, along with a 3.5% payout, you will be eligible for a 100% reimbursement of the digital marketing spend, based on actuals, subject to a maximum cap of INR 5 lakhs, whichever is lower.",
//           },
//         ],
//         executiveIncentive: {
//           amount: 25000,
//           perUnit: true,
//           description: "INR 25,000 per unit",
//         },
//       },
//       {
//         id: "ps_logistic_park",
//         name: "PS Logistic Park",
//         badge: "NEW LAUNCH",
//         note: "Considered as a separate Segment",
//         projects: {
//           newLaunch: ["PS Logistic Park"],
//         },
//         digitalLimit: 300000,
//         currency: "INR",
//         measurementUnit: "sq.ft.",
//         gradient: ["#F9E8D6", "#F3D8BC"],
//         icon: "🏭",
//         slabs: [
//           {
//             tier: 1,
//             area: "Upto 25000 sq.ft.",
//             payoutPercentage: 2.0,
//             reimbursementPercentage: 20,
//             reimbursementAmount: 60000,
//             description: "Upto 20% reimbursement",
//           },
//           {
//             tier: 2,
//             area: "25001 - 60000 sq.ft.",
//             payoutPercentage: 2.5,
//             reimbursementPercentage: 50,
//             reimbursementAmount: 150000,
//             description: "Upto 50% reimbursement",
//           },
//           {
//             tier: 3,
//             area: "60001 - 100000 sq.ft.",
//             payoutPercentage: 3.0,
//             reimbursementPercentage: 80,
//             reimbursementAmount: 240000,
//             description: "Upto 80% reimbursement",
//           },
//           {
//             tier: 4,
//             area: "100001 sq.ft. & above",
//             payoutPercentage: 3.5,
//             reimbursementPercentage: 100,
//             reimbursementAmount: 300000,
//             description: "Upto 100% reimbursement",
//             example:
//               "For bookings of 100001 sq.ft. & above, along with a 3.5% payout, you will be eligible for a 100% reimbursement of the digital marketing spend, based on actuals, subject to a maximum limit of INR 3 lakhs, whichever is lower.",
//           },
//         ],
//         executiveIncentive: {
//           amount: 50000,
//           perUnit: true,
//           description: "INR 50,000 per unit",
//         },
//       },
//     ],
//     annualOperatingPlan: {
//       title: "Annual Operating Plan (AOP)",
//       duration: "10 Months (1st Mar - 31st Dec 2025)",
//       applicableFor: "PS Logistic Park",
//       note: "The qualification of quarter incentive slabs will also be available for rest of the year, adding up to Annual Operating Plan (AOP)",
//       slabs: [
//         {
//           range: "30.00 Cr. - 50.00 Cr.",
//           incentivePercentage: 0.15,
//           minAmount: 300000000,
//           maxAmount: 500000000,
//         },
//         {
//           range: "50.01 Cr. - 70.00 Cr.",
//           incentivePercentage: 0.3,
//           minAmount: 500100000,
//           maxAmount: 700000000,
//         },
//         {
//           range: "70.01 Cr. - 90.00 Cr.",
//           incentivePercentage: 0.5,
//           minAmount: 700100000,
//           maxAmount: 900000000,
//         },
//         {
//           range: "90.01 Cr. - 110.00 Cr.",
//           incentivePercentage: 0.7,
//           minAmount: 900100000,
//           maxAmount: 1100000000,
//         },
//         {
//           range: "110.01 Cr. - 120.00 Cr.",
//           incentivePercentage: 0.9,
//           minAmount: 1100100000,
//           maxAmount: 1200000000,
//         },
//         {
//           range: "120.01 Cr. and above",
//           incentivePercentage: 1.0,
//           minAmount: 1200100000,
//           maxAmount: null,
//         },
//       ],
//     },
//     executiveIncentives: {
//       title: "Empowering Channel Partner Sales Executives",
//       note: "Executive incentive will be applicable on each unit sold, regardless of slab qualification.",
//       categories: [
//         {
//           category: "Premium Segment",
//           amount: 15000,
//           description: "INR 15,000 per unit",
//         },
//         {
//           category: "Luxury Segment",
//           amount: 25000,
//           description: "INR 25,000 per unit",
//         },
//         {
//           category: "Ultra-Luxury Segment",
//           amount: 40000,
//           description: "INR 40,000 per unit",
//         },
//         {
//           category: "Ready to move in segment",
//           amount: 25000,
//           description: "INR 25,000 per unit",
//         },
//         {
//           category: "PS Logistic Park (New Launch)",
//           amount: 50000,
//           description: "INR 50,000 per unit",
//         },
//       ],
//     },
//     termsAndConditions: [
//       {
//         id: 1,
//         condition:
//           "The policy is applicable only for qualified Channel Partners under the PS Group Incentive Program.",
//       },
//       {
//         id: 2,
//         condition:
//           "Only valid bills/invoices from recognised digital advertising platforms (Google, Meta, LinkedIn, YouTube, Real Estate portals, etc.) will be considered as Proof of Spend.",
//       },
//       {
//         id: 3,
//         condition: "Screenshots without official billing will not be accepted.",
//       },
//       {
//         id: 4,
//         condition:
//           "Reimbursements will be released on a quarter-on-quarter basis, subject to achievement verification and bill submission.",
//       },
//       {
//         id: 5,
//         condition:
//           "The reimbursement percentage is directly linked to the Channel Partner's achieved incentive slab for that quarter.",
//       },
//       {
//         id: 6,
//         condition:
//           "Reimbursements will not exceed the maximum cap per segment, regardless of actual spend.",
//       },
//       {
//         id: 7,
//         condition:
//           "The reimbursement is non-transferable and cannot be claimed by third-party vendors or agencies directly.",
//       },
//       {
//         id: 8,
//         condition:
//           "PS Group reserves the right to audit the submitted bills and campaign proofs before processing reimbursement.",
//       },
//       {
//         id: 9,
//         condition:
//           "Any falsification of spends, duplicate billing or non-compliance with policy guidelines will lead to disqualification from the reimbursement program.",
//       },
//       {
//         id: 10,
//         condition:
//           "PS Group reserves the right to revise, amend or withdraw the policy at its sole discretion.",
//       },
//     ],
//     disclaimer:
//       "The Channel Partner Benefit Programme is subject to change/termination at developer's discretion. PS Group reserves the right to modify/amend/withdraw the Programme terms and benefits. Participation implies acceptance of these terms and waiver of claims against PS Group. This Programme is entirely at the developer's discretion.",
//     contactInfo: {
//       website: "www.psgroup.in",
//       websiteNote: "Click on our website link above to know more about us.",
//       email: "incentives@psgroup.in",
//       phone: "+91-XXXXXXXXXX",
//       supportHours: "9 AM - 6 PM (Mon-Fri)",
//     },
//     metadata: {
//       version: "1.0",
//       lastUpdated: "2025-01-09",
//       currency: "INR",
//       validFrom: "2025-10-01",
//       validTill: "2025-12-31",
//     },
//   },
// };










































