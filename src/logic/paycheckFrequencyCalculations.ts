export type PayFrequency = 'weekly' | 'biweekly' | 'semimonthly' | 'monthly';

export interface PaycheckFrequencyInput {
    annualSalary: number;
    payFrequency: PayFrequency;
}

export interface FrequencyBreakdown {
    frequency: string;
    payPerPeriod: number;
    periodsPerYear: number;
}

export interface PaycheckFrequencyResult {
    payPerPaycheck: number;
    monthlyIncome: number;
    annualIncome: number;
    payFrequency: PayFrequency;
    payFrequencyLabel: string;
    periodsPerYear: number;
    weeklyEquivalent: number;
    biweeklyEquivalent: number;
    semimonthlyEquivalent: number;
    monthlyEquivalent: number;
    frequencyBreakdowns: FrequencyBreakdown[];
    message: string;
}

const FREQUENCY_CONFIG: Record<PayFrequency, { label: string; periodsPerYear: number }> = {
    weekly: { label: 'Weekly', periodsPerYear: 52 },
    biweekly: { label: 'Biweekly', periodsPerYear: 26 },
    semimonthly: { label: 'Semi-Monthly', periodsPerYear: 24 },
    monthly: { label: 'Monthly', periodsPerYear: 12 }
};

export function calculatePaycheckFrequency(input: PaycheckFrequencyInput): PaycheckFrequencyResult {
    const annualSalary = Math.max(0, input.annualSalary);
    const payFrequency = input.payFrequency;

    const config = FREQUENCY_CONFIG[payFrequency];
    const periodsPerYear = config.periodsPerYear;
    const payFrequencyLabel = config.label;

    // Calculate pay per paycheck for selected frequency
    const payPerPaycheck = annualSalary / periodsPerYear;
    const monthlyIncome = annualSalary / 12;
    const annualIncome = annualSalary;

    // Calculate equivalents for all frequencies
    const weeklyEquivalent = annualSalary / 52;
    const biweeklyEquivalent = annualSalary / 26;
    const semimonthlyEquivalent = annualSalary / 24;
    const monthlyEquivalent = annualSalary / 12;

    // Build breakdown for all frequencies
    const frequencyBreakdowns: FrequencyBreakdown[] = [
        { frequency: 'Weekly', payPerPeriod: weeklyEquivalent, periodsPerYear: 52 },
        { frequency: 'Biweekly', payPerPeriod: biweeklyEquivalent, periodsPerYear: 26 },
        { frequency: 'Semi-Monthly', payPerPeriod: semimonthlyEquivalent, periodsPerYear: 24 },
        { frequency: 'Monthly', payPerPeriod: monthlyEquivalent, periodsPerYear: 12 }
    ];

    // Generate message
    let message: string;
    if (annualSalary === 0) {
        message = 'Enter your annual salary to calculate';
    } else {
        message = `${periodsPerYear} paychecks per year with ${payFrequencyLabel.toLowerCase()} pay`;
    }

    return {
        payPerPaycheck,
        monthlyIncome,
        annualIncome,
        payFrequency,
        payFrequencyLabel,
        periodsPerYear,
        weeklyEquivalent,
        biweeklyEquivalent,
        semimonthlyEquivalent,
        monthlyEquivalent,
        frequencyBreakdowns,
        message
    };
}
