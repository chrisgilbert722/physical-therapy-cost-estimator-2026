export interface PTCostInput {
    sessionType: 'standard' | 'specialized';
    costPerSession: number;
    sessionsPerWeek: number;
    totalWeeks: number;
    insuranceCoverage: 'none' | 'partial' | 'copay';
    coveragePercent: number;
    copayAmount: number;
    region: 'low' | 'average' | 'high';
}

export interface PTCostResult {
    totalSessions: number;
    costPerSessionLow: number;
    costPerSessionHigh: number;
    grossTotalLow: number;
    grossTotalHigh: number;
    insuranceCoveredLow: number;
    insuranceCoveredHigh: number;
    outOfPocketLow: number;
    outOfPocketHigh: number;
    regionalAdjustmentLow: number;
    regionalAdjustmentHigh: number;
    nationalAveragePerSession: number;
    typicalCourseTotal: number;
}

export const defaultValues: PTCostInput = {
    sessionType: 'standard',
    costPerSession: 0,
    sessionsPerWeek: 2,
    totalWeeks: 8,
    insuranceCoverage: 'copay',
    coveragePercent: 80,
    copayAmount: 40,
    region: 'average'
};

export function calculatePTCost(input: PTCostInput): PTCostResult {
    // Default session costs by type (low-high range)
    const defaultSessionCosts = {
        standard: { low: 100, high: 175 },
        specialized: { low: 150, high: 300 }
    };

    // Regional multipliers
    const regionMultipliers = {
        low: 0.85,
        average: 1.0,
        high: 1.25
    };

    // Calculate total sessions
    const totalSessions = input.sessionsPerWeek * input.totalWeeks;

    // Determine per-session cost
    const baseCostLow = input.costPerSession > 0
        ? input.costPerSession
        : defaultSessionCosts[input.sessionType].low;
    const baseCostHigh = input.costPerSession > 0
        ? input.costPerSession
        : defaultSessionCosts[input.sessionType].high;

    // Apply regional multiplier to session costs
    const regionMultiplier = regionMultipliers[input.region];
    const costPerSessionLow = baseCostLow * regionMultiplier;
    const costPerSessionHigh = baseCostHigh * regionMultiplier;

    // Calculate gross total (before insurance)
    const grossTotalLow = costPerSessionLow * totalSessions;
    const grossTotalHigh = costPerSessionHigh * totalSessions;

    // Calculate regional adjustment for display
    const baseGrossLow = baseCostLow * totalSessions;
    const baseGrossHigh = baseCostHigh * totalSessions;
    const regionalAdjustmentLow = grossTotalLow - baseGrossLow;
    const regionalAdjustmentHigh = grossTotalHigh - baseGrossHigh;

    // Calculate insurance coverage and out-of-pocket
    let insuranceCoveredLow: number;
    let insuranceCoveredHigh: number;
    let outOfPocketLow: number;
    let outOfPocketHigh: number;

    if (input.insuranceCoverage === 'none') {
        // Self-pay: patient pays everything
        insuranceCoveredLow = 0;
        insuranceCoveredHigh = 0;
        outOfPocketLow = grossTotalLow;
        outOfPocketHigh = grossTotalHigh;
    } else if (input.insuranceCoverage === 'partial') {
        // Percentage coverage
        const coverageRate = (input.coveragePercent || 80) / 100;
        insuranceCoveredLow = grossTotalLow * coverageRate;
        insuranceCoveredHigh = grossTotalHigh * coverageRate;
        outOfPocketLow = grossTotalLow - insuranceCoveredLow;
        outOfPocketHigh = grossTotalHigh - insuranceCoveredHigh;
    } else {
        // Copay per session
        const copay = input.copayAmount || 40;
        outOfPocketLow = copay * totalSessions;
        outOfPocketHigh = copay * totalSessions;
        insuranceCoveredLow = Math.max(0, grossTotalLow - outOfPocketLow);
        insuranceCoveredHigh = Math.max(0, grossTotalHigh - outOfPocketHigh);
    }

    // National averages for comparison
    const nationalAveragePerSession = 150;
    const typicalCourseTotal = nationalAveragePerSession * 12; // 12 sessions typical

    return {
        totalSessions,
        costPerSessionLow: Math.round(costPerSessionLow),
        costPerSessionHigh: Math.round(costPerSessionHigh),
        grossTotalLow: Math.round(grossTotalLow),
        grossTotalHigh: Math.round(grossTotalHigh),
        insuranceCoveredLow: Math.round(insuranceCoveredLow),
        insuranceCoveredHigh: Math.round(insuranceCoveredHigh),
        outOfPocketLow: Math.round(outOfPocketLow),
        outOfPocketHigh: Math.round(outOfPocketHigh),
        regionalAdjustmentLow: Math.round(regionalAdjustmentLow),
        regionalAdjustmentHigh: Math.round(regionalAdjustmentHigh),
        nationalAveragePerSession,
        typicalCourseTotal
    };
}
