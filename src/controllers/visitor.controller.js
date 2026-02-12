import {
  cancelVisitorUseCase,
  createVisitorUseCase,
  exitVisitorUseCase,
  listVisitorsUseCase,
} from "../usecases/visitor.usecase.js";
import {
  createVisitorSchema,
  exitVisitorSchema,
} from "../validators/visitor.validator.js";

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

export const listVisitors = async (req, res) => {
  try {
    const result = await listVisitorsUseCase(req.query);

    return res.status(200).json({
      success: true,
      message: "Visitors fetched successfully",
      data: result,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

export const exitVisitor = async (req, res) => {
  try {
    const { error, value } = exitVisitorSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const result = await exitVisitorUseCase(req.params.id, value);

    return res.status(200).json({
      success: true,
      message: "Visitor exited successfully",
      data: result,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

export const cancelVisitor = async (req, res) => {
  try {
    const result = await cancelVisitorUseCase(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Visitor cancelled successfully",
      data: result,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

export const deleteVisitor = async (req, res) => {
  try {
    const result = await deleteVisitorUseCase(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Visitor deleted successfully",
      data: result,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};
