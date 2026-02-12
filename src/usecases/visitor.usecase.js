import { normalizePlateNumber } from "../utils/format.js";
import {
  findActiveVisitor,
  createVisitor,
  listVisitors,
  countVisitors,
} from "../repositories/visitor.repository.js";

export const createVisitorUseCase = async (data) => {
  const normalizedPlate = normalizePlateNumber(data.plateNumber);

  const existing = await findActiveVisitor(normalizedPlate, data.visitDate);

  if (existing) {
    throw new Error("Vehicle already entered for this date");
  }

  const visitor = await createVisitor({
    ...data,
    plateNumber: normalizedPlate,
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
    filters.plateNumber = normalizePlateNumber(query.plateNumber);
  }

  if (query.visitDate) {
    filters.visitDate = new Date(query.visitDate);
  }

  if (query.status) {
    filters.status = query.status;
  }

  const visitors = await listVisitors(filters, page, limit);
  const total = await countVisitors(filters);

  return {
    total,
    page,
    limit,
    data: visitors,
  };
};
