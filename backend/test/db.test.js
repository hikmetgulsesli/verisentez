import { test } from 'node:test';
import assert from 'node:assert';
import { createAnalysis, getAnalysisById, addLogEntry, getLogsByAnalysisId, updateAnalysisStatus } from '../src/services/analysis.service.js';
import prisma from '../src/db.js';

test('Database operations', async (t) => {
  let analysisId;

  await t.test('createAnalysis should insert a new record', async () => {
    const analysis = await createAnalysis({ fileName: 'test.log' });
    assert.strictEqual(analysis.fileName, 'test.log');
    assert.strictEqual(analysis.status, 'PENDING');
    analysisId = analysis.id;
  });

  await t.test('getAnalysisById should retrieve the analysis', async () => {
    const analysis = await getAnalysisById(analysisId);
    assert.strictEqual(analysis.id, analysisId);
    assert.strictEqual(analysis.fileName, 'test.log');
  });

  await t.test('updateAnalysisStatus should update status', async () => {
    const updated = await updateAnalysisStatus(analysisId, 'COMPLETED');
    assert.strictEqual(updated.status, 'COMPLETED');
    const analysis = await getAnalysisById(analysisId);
    assert.strictEqual(analysis.status, 'COMPLETED');
  });

  await t.test('addLogEntry should add log entry', async () => {
    const entry = await addLogEntry(analysisId, {
      level: 'ERROR',
      message: 'Something went wrong',
      timestamp: new Date().toISOString(),
      suggestion: 'Check configuration'
    });
    assert.strictEqual(entry.analysisId, analysisId);
    assert.strictEqual(entry.level, 'ERROR');
  });

  await t.test('getLogsByAnalysisId should retrieve logs', async () => {
    const logs = await getLogsByAnalysisId(analysisId);
    assert.strictEqual(logs.length, 1);
    assert.strictEqual(logs[0].message, 'Something went wrong');
  });

  // Cleanup
  t.after(async () => {
    if (analysisId) {
      await prisma.logEntry.deleteMany({ where: { analysisId } });
      await prisma.analysisHistory.delete({ where: { id: analysisId } });
    }
    await prisma.$disconnect();
  });
});
