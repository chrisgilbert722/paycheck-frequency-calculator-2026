import React from 'react';

export const SEOText: React.FC = () => {
    return (
        <div className="card" style={{ background: '#F8FAFC' }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                This paycheck frequency calculator compares estimated pay amounts across different
                paycheck schedules including weekly, biweekly, semi-monthly, and monthly frequencies.
                These figures are estimates only and represent gross pay before taxes, benefits, and
                other deductions. Actual paycheck amounts will vary based on your specific employment
                terms. This calculator is for informational purposes and does not constitute financial guidance.
            </p>
        </div>
    );
};
