import {
  findActiveVisitor,
  createVisitor,
} from "../repositories/visitor.repository.js";

export const createVisitorUseCase = async (data) => {
  const normalizedPlate = data.plateNumber.trim().toUpperCase();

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
