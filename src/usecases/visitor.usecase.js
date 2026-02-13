import { normalizePlateNumber } from "../utils/format.js";
import {
  findActiveVisitor,
  createVisitor,
  listVisitors,
  countVisitors,
  updateVisitor,
  findVisitorById,
  getAllVisitorsForExport,
  softDeleteVisitor,
} from "../repositories/visitor.repository.js";
import logger from "../utils/logger.js";


export const createVisitorUseCase = async (data) => {
  const normalizedPlate = normalizePlateNumber(data.plateNumber);

  const vDate = new Date(data.visitDate);
  const eTime = new Date(data.entryTime);

  if (vDate.toDateString() !== eTime.toDateString()) {
    throw new Error("Visit date and entry time must be on the same day");
  }

  // Normalize visitDate to UTC midnight for consistent filtering
  const vDateStr = vDate.toISOString().split('T')[0];
  const normalizedVisitDate = new Date(`${vDateStr}T00:00:00.000Z`);

  const existing = await findActiveVisitor(normalizedPlate, normalizedVisitDate);



  if (existing) {
    throw new Error("Vehicle already entered for this date");
  }


  const visitor = await createVisitor({
    ...data,
    plateNumber: normalizedPlate,
    visitDate: normalizedVisitDate,
    status: "ENTERED",
  });


  return visitor;
};

export const listVisitorsUseCase = async (query) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;

  const filters = {
    isDeleted: false,
  };

  if (query.plateNumber) {
    filters.plateNumber = {
      contains: normalizePlateNumber(query.plateNumber),
      mode: 'insensitive'
    };
  }


  if (query.visitDate) {
    const dStr = new Date(query.visitDate).toISOString().split('T')[0];
    filters.visitDate = new Date(`${dStr}T00:00:00.000Z`);
  }


  if (query.status) {
    filters.status = query.status;
  }
  logger.info("Listing visitors with filters:", filters);


  const visitors = await listVisitors(filters, page, limit);
  const total = await countVisitors(filters);

  return {
    total,
    page,
    limit,
    data: visitors,
  };
};

export const exitVisitorUseCase = async (id, data) => {
  const visitor = await findVisitorById(id);

  if (!visitor || visitor.isDeleted) {
    throw new Error("Visitor not found");
  }

  if (visitor.status === "EXITED") {
    throw new Error("Visitor already exited");
  }

  if (visitor.status === "CANCELLED") {
    throw new Error("Cannot exit a cancelled visitor");
  }

  const updatedVisitor = await updateVisitor(id, {
    status: "EXITED",
    exitTime: new Date(data.exitTime),
    exitGate: data.exitGate,
  });

  return updatedVisitor;
};

export const cancelVisitorUseCase = async (id) => {
  const visitor = await findVisitorById(id);

  if (!visitor || visitor.isDeleted) {
    throw new Error("Visitor not found");
  }

  if (visitor.status === "EXITED") {
    throw new Error("Cannot cancel an exited visitor");
  }

  if (visitor.status === "CANCELLED") {
    throw new Error("Visitor already cancelled");
  }

  const updatedVisitor = await updateVisitor(id, {
    status: "CANCELLED",
  });

  return updatedVisitor;
};

export const deleteVisitorUseCase = async (id) => {
  const visitor = await findVisitorById(id);

  if (!visitor || visitor.isDeleted) {
    throw new Error("Visitor not found");
  }

  const deletedVisitor = await softDeleteVisitor(id);

  return deletedVisitor;
};

export const exportVisitorsExcelUseCase = async (query = {}) => {
  const filters = {};

  if (query.plateNumber) {
    filters.plateNumber = {
      contains: normalizePlateNumber(query.plateNumber),
      mode: 'insensitive'
    };
  }

  if (query.visitDate) {
    const dStr = new Date(query.visitDate).toISOString().split('T')[0];
    filters.visitDate = new Date(`${dStr}T00:00:00.000Z`);
  }

  if (query.status) {
    filters.status = query.status;
  }

  return getAllVisitorsForExport(filters);
};


export const getVisitorByIdUseCase = async (id) => {
  const visitor = await findVisitorById(id);

  if (!visitor || visitor.isDeleted) {
    throw new Error("Visitor not found");
  }

  return visitor;
};

export const updateVisitorUseCase = async (id, data) => {
  const visitor = await findVisitorById(id);

  if (!visitor || visitor.isDeleted) {
    throw new Error("Visitor not found");
  }

  if (data.plateNumber) {
    data.plateNumber = normalizePlateNumber(data.plateNumber);
  }

  const updatedVisitor = await updateVisitor(id, data);

  return updatedVisitor;
};

