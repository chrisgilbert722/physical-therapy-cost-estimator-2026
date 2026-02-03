import { PTCostResult, PTCostInput } from '../logic/ptCostCalculations';

interface BreakdownTableProps {
    result: PTCostResult;
    inputs: PTCostInput;
}

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const sessionTypeLabels = {
        standard: 'Standard Physical Therapy',
        specialized: 'Specialized Rehab'
    };

    const regionLabels = {
        low: 'Low-cost area',
        average: 'Average',
        high: 'High-cost area'
    };

    const insuranceLabels = {
        none: 'No Insurance (self-pay)',
        partial: `Partial Coverage (${inputs.coveragePercent}%)`,
        copay: `Copay (${formatCurrency(inputs.copayAmount)}/session)`
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Component</th>
                        <th style={{ textAlign: 'right' }}>Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Session Type</td>
                        <td style={{ textAlign: 'right' }}>{sessionTypeLabels[inputs.sessionType]}</td>
                    </tr>
                    <tr>
                        <td>Region</td>
                        <td style={{ textAlign: 'right' }}>{regionLabels[inputs.region]}</td>
                    </tr>
                    <tr>
                        <td>Sessions per Week</td>
                        <td style={{ textAlign: 'right' }}>{inputs.sessionsPerWeek}</td>
                    </tr>
                    <tr>
                        <td>Treatment Duration</td>
                        <td style={{ textAlign: 'right' }}>{inputs.totalWeeks} weeks</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Total Sessions</td>
                        <td style={{ textAlign: 'right' }}>{result.totalSessions}</td>
                    </tr>
                    <tr>
                        <td>Cost per Session</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.costPerSessionLow)} – {formatCurrency(result.costPerSessionHigh)}</td>
                    </tr>
                    <tr>
                        <td>Gross Total (before insurance)</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.grossTotalLow)} – {formatCurrency(result.grossTotalHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Insurance Coverage</td>
                        <td style={{ textAlign: 'right' }}>{insuranceLabels[inputs.insuranceCoverage]}</td>
                    </tr>
                    <tr style={{ color: 'var(--color-positive)' }}>
                        <td>Insurance Covers</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.insuranceCoveredLow)} – {formatCurrency(result.insuranceCoveredHigh)}</td>
                    </tr>
                    <tr>
                        <td>Regional Adjustment ({inputs.region === 'low' ? '-15%' : inputs.region === 'high' ? '+25%' : '0%'})</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.regionalAdjustmentLow)} – {formatCurrency(result.regionalAdjustmentHigh)}</td>
                    </tr>
                    <tr style={{
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: result.outOfPocketHigh <= 1000 ? 'var(--color-positive)' : 'var(--color-negative)'
                    }}>
                        <td>Your Out-of-Pocket Total</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.outOfPocketLow)} – {formatCurrency(result.outOfPocketHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td colSpan={2} style={{ fontWeight: 600, color: 'var(--color-text-muted)', paddingTop: 'var(--space-4)' }}>
                            Cost Comparisons (informational)
                        </td>
                    </tr>
                    <tr>
                        <td>Average PT Cost per Session (national)</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.nationalAveragePerSession)}</td>
                    </tr>
                    <tr>
                        <td>Typical Treatment Course (12 sessions)</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.typicalCourseTotal)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
