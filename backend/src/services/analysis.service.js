import prisma from '../db.js';

export const createAnalysis = async ({ fileName, status = 'PENDING' }) => {
  return await prisma.analysisHistory.create({
    data: {
      fileName,
      status,
    },
  });
};

export const getAnalysisById = async (id) => {
  return await prisma.analysisHistory.findUnique({
    where: { id: parseInt(id) },
    include: { logs: true },
  });
};

export const updateAnalysisStatus = async (id, status) => {
  return await prisma.analysisHistory.update({
    where: { id: parseInt(id) },
    data: { status },
  });
};

export const addLogEntry = async (analysisId, { level, message, timestamp, suggestion }) => {
  return await prisma.logEntry.create({
    data: {
      analysisId: parseInt(analysisId),
      level,
      message,
      timestamp: new Date(timestamp),
      suggestion,
    },
  });
};

export const getLogsByAnalysisId = async (analysisId) => {
  return await prisma.logEntry.findMany({
    where: { analysisId: parseInt(analysisId) },
  });
};
