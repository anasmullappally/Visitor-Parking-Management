import { createVisitorUseCase } from "../usecases/visitor.usecase.js";
import { createVisitorSchema } from "../validators/visitor.validator.js";

export const createVisitor = async (req, res) => {
  try {
    const { error, value } = createVisitorSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const result = await createVisitorUseCase(value);

    return res.status(201).json({
      success: true,
      message: "Visitor registered successfully",
      data: result,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};
