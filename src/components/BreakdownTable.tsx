import React from 'react';
import type { PaycheckFrequencyResult } from '../logic/paycheckFrequencyCalculations';

interface BreakdownTableProps {
    result: PaycheckFrequencyResult;
}

const formatMoney = (val: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(val);
};

export const BreakdownTable: React.FC<BreakdownTableProps> = ({ result }) => {
    return (
        <div className="card" style={{ padding: '0' }}>
            {/* All Frequencies Comparison */}
            <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontSize: '1rem' }}>Estimated Pay by Frequency</h3>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem' }}>
                <thead>
                    <tr style={{ borderBottom: '1px solid var(--color-border)', background: '#F8FAFC' }}>
                        <th style={{ padding: 'var(--space-3) var(--space-6)', textAlign: 'left', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                            Frequency
                        </th>
                        <th style={{ padding: 'var(--space-3) var(--space-6)', textAlign: 'right', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                            Pay Per Period
                        </th>
                        <th style={{ padding: 'var(--space-3) var(--space-6)', textAlign: 'right', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                            Periods/Year
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {result.frequencyBreakdowns.map((breakdown, idx) => {
                        const isSelected = breakdown.frequency.toLowerCase().replace('-', '') === result.payFrequencyLabel.toLowerCase().replace('-', '');
                        return (
                            <tr key={idx} style={{
                                borderBottom: idx === result.frequencyBreakdowns.length - 1 ? 'none' : '1px solid var(--color-border)',
                                backgroundColor: isSelected ? '#E0F2FE' : (idx % 2 === 0 ? 'transparent' : '#F8FAFC')
                            }}>
                                <td style={{
                                    padding: 'var(--space-3) var(--space-6)',
                                    color: isSelected ? '#0369A1' : 'var(--color-text-secondary)',
                                    fontWeight: isSelected ? 600 : 400
                                }}>
                                    {breakdown.frequency}
                                    {isSelected && ' ✓'}
                                </td>
                                <td style={{
                                    padding: 'var(--space-3) var(--space-6)',
                                    textAlign: 'right',
                                    fontWeight: isSelected ? 700 : 400,
                                    color: isSelected ? '#0369A1' : 'inherit'
                                }}>
                                    {formatMoney(breakdown.payPerPeriod)}
                                </td>
                                <td style={{
                                    padding: 'var(--space-3) var(--space-6)',
                                    textAlign: 'right',
                                    color: isSelected ? '#0369A1' : 'var(--color-text-muted)'
                                }}>
                                    {breakdown.periodsPerYear}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};
