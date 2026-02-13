import prisma from "../config/prisma.js";

export const findActiveVisitor = async (plateNumber, visitDate) => {
  return prisma.visitor.findFirst({
    where: {
      plateNumber,
      visitDate: new Date(visitDate),
      status: "ENTERED",
      isDeleted: false,
    },
  });
};

export const createVisitor = async (data) => {
  return prisma.visitor.create({
    data,
  });
};

export const listVisitors = async (filters, page, limit) => {
  const skip = (page - 1) * limit;

  return prisma.visitor.findMany({
    where: filters,
    skip,
    take: limit,
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const countVisitors = async (filters) => {
  return prisma.visitor.count({
    where: filters,
  });
};

export const findVisitorById = async (id) => {
  return prisma.visitor.findUnique({
    where: { id: Number(id) },
  });
};

export const updateVisitor = async (id, data) => {
  return prisma.visitor.update({
    where: { id: Number(id) },
    data,
  });
};

export const softDeleteVisitor = async (id) => {
  return prisma.visitor.update({
    where: { id: Number(id) },
    data: {
      isDeleted: true,
    },
  });
};

export const getAllVisitorsForExport = async (filters = {}) => {
  return prisma.visitor.findMany({
    where: {
      ...filters,
      isDeleted: false,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

