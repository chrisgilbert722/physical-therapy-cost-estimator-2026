import { PTCostResult } from '../logic/ptCostCalculations';

interface ResultsPanelProps {
    result: PTCostResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const bgColor = result.outOfPocketHigh <= 1000 ? 'var(--color-positive)' : 'var(--color-negative)';

    return (
        <div className="results-panel" style={{ background: bgColor }}>
            <h2>Estimated Out-of-Pocket Cost</h2>
            <div className="hero-number">
                {formatCurrency(result.outOfPocketLow)} – {formatCurrency(result.outOfPocketHigh)}
            </div>
            <div className="hero-label">your estimated total cost</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.costPerSessionLow)} – {formatCurrency(result.costPerSessionHigh)}</div>
                    <div className="stat-label">Per Session</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{result.totalSessions}</div>
                    <div className="stat-label">Total Sessions</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.insuranceCoveredLow)} – {formatCurrency(result.insuranceCoveredHigh)}</div>
                    <div className="stat-label">Insurance Covers</div>
                </div>
            </div>
        </div>
    );
}
