import React from 'react';
import type { PaycheckFrequencyInput, PayFrequency } from '../logic/paycheckFrequencyCalculations';

interface ScenarioControlsProps {
    values: PaycheckFrequencyInput;
    onChange: (field: keyof PaycheckFrequencyInput, value: number | boolean | PayFrequency) => void;
}

export const ScenarioControls: React.FC<ScenarioControlsProps> = ({ values, onChange }) => {
    const salaryOptions = [
        { label: '$40,000', value: 40000 },
        { label: '$60,000', value: 60000 },
        { label: '$80,000', value: 80000 },
        { label: '$100,000', value: 100000 },
    ];

    const frequencyOptions: Array<{ label: string; value: PayFrequency }> = [
        { label: 'Weekly', value: 'weekly' },
        { label: 'Biweekly', value: 'biweekly' },
        { label: 'Semi-Mo', value: 'semimonthly' },
        { label: 'Monthly', value: 'monthly' },
    ];

    return (
        <div className="card">
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Quick Adjustments</h3>

            {/* Salary Quick Select */}
            <div style={{ marginBottom: 'var(--space-4)' }}>
                <label style={{ marginBottom: 'var(--space-2)' }}>Annual Salary</label>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    {salaryOptions.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => onChange('annualSalary', option.value)}
                            style={{
                                flex: 1,
                                padding: 'var(--space-2) var(--space-3)',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                border: '1px solid',
                                borderColor: values.annualSalary === option.value ? 'var(--color-primary)' : 'var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                background: values.annualSalary === option.value ? 'var(--color-primary)' : 'transparent',
                                color: values.annualSalary === option.value ? '#fff' : 'var(--color-text-primary)',
                                cursor: 'pointer'
                            }}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Frequency Quick Select */}
            <div>
                <label style={{ marginBottom: 'var(--space-2)' }}>Pay Frequency</label>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    {frequencyOptions.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => onChange('payFrequency', option.value)}
                            style={{
                                flex: 1,
                                padding: 'var(--space-2) var(--space-3)',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                border: '1px solid',
                                borderColor: values.payFrequency === option.value ? 'var(--color-primary)' : 'var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                background: values.payFrequency === option.value ? 'var(--color-primary)' : 'transparent',
                                color: values.payFrequency === option.value ? '#fff' : 'var(--color-text-primary)',
                                cursor: 'pointer'
                            }}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
