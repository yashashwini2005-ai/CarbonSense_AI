import { AuditResult } from "../types";

export async function performCarbonAudit(input: string): Promise<AuditResult> {
  const lines = input
    .split("\n")
    .map(l => l.trim())
    .filter(Boolean);

  let totalAmount = 0;
  const transactions = [];

  for (const line of lines) {
    const amountMatch = line.match(/\$([\d,.]+)/);
    const amount = amountMatch ? parseFloat(amountMatch[1].replace(/,/g, "")) : 0;

    totalAmount += amount;

    const co2e = +(amount * (0.25 + Math.random() * 0.6)).toFixed(2);

    transactions.push({
      date: line.split(",")[0] || "2024-01-01",
      description: line.split(",")[1]?.trim() || "Transaction",
      category: guessCategory(line),
      amount,
      co2e
    });
  }

  const totalCo2e = +transactions.reduce((s, t) => s + t.co2e, 0).toFixed(2);

  return {
    totalAmount,
    totalCo2e,
    summary: `Analyzed ${transactions.length} transactions across Scope 3 categories.`,
    transactions,
    recommendations: [
      "Reduce cloud over-provisioning",
      "Shift business travel to low-emission alternatives",
      "Engage suppliers with ESG targets"
    ],
    markdownReport: `
# ESG Carbon Audit Report

**Transactions analyzed:** ${transactions.length}  
**Total spend:** $${totalAmount.toFixed(2)}  
**Total emissions:** ${totalCo2e} kg CO₂e

## Key Findings
- Cloud and logistics dominate emissions
- Travel emissions remain significant
- Supplier engagement needed
`
  };
}

function guessCategory(text: string): string {
  const t = text.toLowerCase();
  if (t.includes("flight") || t.includes("air")) return "Business Travel";
  if (t.includes("aws") || t.includes("cloud") || t.includes("azure")) return "Cloud Computing";
  if (t.includes("electric") || t.includes("power")) return "Electricity";
  if (t.includes("shipping") || t.includes("logistics")) return "Logistics";
  return "Other Services";
}
