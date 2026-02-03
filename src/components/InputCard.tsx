import { PTCostInput } from '../logic/ptCostCalculations';

interface InputCardProps {
    inputs: PTCostInput;
    onInputChange: (newInputs: Partial<PTCostInput>) => void;
}

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-group">
                <label htmlFor="sessionType">Session Type</label>
                <select
                    id="sessionType"
                    value={inputs.sessionType}
                    onChange={(e) => onInputChange({ sessionType: e.target.value as PTCostInput['sessionType'] })}
                >
                    <option value="standard">Standard Physical Therapy</option>
                    <option value="specialized">Specialized Rehab (neurological, post-surgical, sports)</option>
                </select>
            </div>

            <div className="input-group">
                <label htmlFor="costPerSession">Cost per Session ($)</label>
                <input
                    type="number"
                    id="costPerSession"
                    value={inputs.costPerSession || ''}
                    onChange={(e) => onInputChange({ costPerSession: Number(e.target.value) || 0 })}
                    placeholder="Leave blank for typical defaults"
                    min="0"
                />
            </div>

            <div className="input-group">
                <label htmlFor="sessionsPerWeek">Sessions per Week</label>
                <select
                    id="sessionsPerWeek"
                    value={inputs.sessionsPerWeek}
                    onChange={(e) => onInputChange({ sessionsPerWeek: Number(e.target.value) })}
                >
                    <option value="1">1 session per week</option>
                    <option value="2">2 sessions per week</option>
                    <option value="3">3 sessions per week</option>
                    <option value="4">4 sessions per week</option>
                    <option value="5">5 sessions per week</option>
                </select>
            </div>

            <div className="input-group">
                <label htmlFor="totalWeeks">Total Weeks of Treatment</label>
                <input
                    type="number"
                    id="totalWeeks"
                    value={inputs.totalWeeks || ''}
                    onChange={(e) => onInputChange({ totalWeeks: Number(e.target.value) || 0 })}
                    placeholder="Expected duration in weeks"
                    min="1"
                    max="52"
                />
            </div>

            <div className="input-group">
                <label htmlFor="insuranceCoverage">Insurance Coverage</label>
                <select
                    id="insuranceCoverage"
                    value={inputs.insuranceCoverage}
                    onChange={(e) => onInputChange({ insuranceCoverage: e.target.value as PTCostInput['insuranceCoverage'] })}
                >
                    <option value="none">No Insurance (self-pay)</option>
                    <option value="partial">Partial Coverage (percentage)</option>
                    <option value="copay">Copay per Session</option>
                </select>
            </div>

            {inputs.insuranceCoverage === 'partial' && (
                <div className="input-group">
                    <label htmlFor="coveragePercent">Insurance Coverage (%)</label>
                    <input
                        type="number"
                        id="coveragePercent"
                        value={inputs.coveragePercent || ''}
                        onChange={(e) => onInputChange({ coveragePercent: Number(e.target.value) || 0 })}
                        placeholder="Percentage insurance covers (e.g., 80)"
                        min="0"
                        max="100"
                    />
                </div>
            )}

            {inputs.insuranceCoverage === 'copay' && (
                <div className="input-group">
                    <label htmlFor="copayAmount">Copay per Session ($)</label>
                    <input
                        type="number"
                        id="copayAmount"
                        value={inputs.copayAmount || ''}
                        onChange={(e) => onInputChange({ copayAmount: Number(e.target.value) || 0 })}
                        placeholder="Your copay amount per visit"
                        min="0"
                    />
                </div>
            )}

            <div className="input-group">
                <label htmlFor="region">Region Cost Tier</label>
                <select
                    id="region"
                    value={inputs.region}
                    onChange={(e) => onInputChange({ region: e.target.value as PTCostInput['region'] })}
                >
                    <option value="low">Low-cost area (rural, lower cost of living)</option>
                    <option value="average">Average (suburban, typical metro)</option>
                    <option value="high">High-cost area (major metro, high cost of living)</option>
                </select>
            </div>
        </div>
    );
}
