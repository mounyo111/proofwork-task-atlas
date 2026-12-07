import { describe, expect, it } from 'vitest';
import { canOpenPilot, csvCell } from './workspace-rules';
const draft = { executionMode: 'remote' as const, workersNeeded: 1, rewardPi: null, evidence: [{type: 'written_report' as const, count: 1}] };
describe('prelaunch pilot safety', () => {
 it('allows only a single remote written-report assignment', () => { expect(canOpenPilot(draft)).toBe(true); expect(canOpenPilot({...draft,executionMode:'physical'})).toBe(false); expect(canOpenPilot({...draft,workersNeeded:2})).toBe(false); });
 it('does not offer any Pi reward without payments', () => { expect(canOpenPilot({...draft,rewardPi:0})).toBe(false); expect(canOpenPilot({...draft,rewardPi:10})).toBe(false); });
 it('does not claim unsupported photo evidence', () => { expect(canOpenPilot({...draft,evidence:[{type:'photo',count:1}]})).toBe(false); });
 it('escapes CSV formulas and embedded quotes', () => { expect(csvCell('=1+1')).toBe('"\'=1+1"'); expect(csvCell('a"b')).toBe('"a""b"'); });
});
