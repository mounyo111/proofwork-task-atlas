import type { TaskDraft } from './tasks/draft-schema';
export function canOpenPilot(draft: Pick<TaskDraft, 'executionMode' | 'workersNeeded' | 'rewardPi' | 'evidence'>) {
 return draft.executionMode === 'remote' && draft.workersNeeded === 1 && draft.rewardPi === null && draft.evidence.length === 1 && draft.evidence[0]?.type === 'written_report' && draft.evidence[0]?.count === 1;
}
export function csvCell(value: unknown) {
 const text = String(value ?? '');
 return `"${(/^[=+@\-\t\r]/.test(text) ? "'" : '') + text.replaceAll('"', '""')}"`;
}
