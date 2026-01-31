import React from 'react';
import type { PaycheckFrequencyInput, PayFrequency } from '../logic/paycheckFrequencyCalculations';

interface InputCardProps {
    values: PaycheckFrequencyInput;
    onChange: (field: keyof PaycheckFrequencyInput, value: number | boolean | PayFrequency) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    return (
        <div className="card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {/* Annual Salary */}
                <div>
                    <label htmlFor="annualSalary">Annual Salary ($)</label>
                    <input
                        type="number"
                        id="annualSalary"
                        value={values.annualSalary}
                        onChange={(e) => onChange('annualSalary', parseFloat(e.target.value) || 0)}
                        min="0"
                        step="1000"
                    />
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        Your total yearly salary before taxes
                    </span>
                </div>

                {/* Pay Frequency */}
                <div>
                    <label htmlFor="payFrequency">Pay Frequency</label>
                    <select
                        id="payFrequency"
                        value={values.payFrequency}
                        onChange={(e) => onChange('payFrequency', e.target.value as PayFrequency)}
                        style={{
                            width: '100%',
                            padding: 'var(--space-3)',
                            fontSize: '1rem',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            background: '#fff'
                        }}
                    >
                        <option value="weekly">Weekly (52 paychecks/year)</option>
                        <option value="biweekly">Biweekly (26 paychecks/year)</option>
                        <option value="semimonthly">Semi-Monthly (24 paychecks/year)</option>
                        <option value="monthly">Monthly (12 paychecks/year)</option>
                    </select>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        How often you receive your paycheck
                    </span>
                </div>
            </div>
        </div>
    );
};
