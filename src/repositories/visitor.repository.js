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
