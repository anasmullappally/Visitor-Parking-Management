import {
  cancelVisitorUseCase,
  createVisitorUseCase,
  deleteVisitorUseCase,
  exitVisitorUseCase,
  exportVisitorsExcelUseCase,
  getVisitorByIdUseCase,
  listVisitorsUseCase,
  updateVisitorUseCase,
} from "../usecases/visitor.usecase.js";
import {
  createVisitorSchema,
  exitVisitorSchema,
  updateVisitorSchema,
} from "../validators/visitor.validator.js";
import ExcelJS from "exceljs";
import PDFDocument from "pdfkit";
import logger from "../utils/logger.js";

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

    logger.info(
      `Visitor registered: ${result.plateNumber} by user ${req.user?.id || "unknown"}`,
    );

    return res.status(201).json({
      success: true,
      message: "Visitor registered successfully",
      data: result,
    });
  } catch (err) {
    logger.error(`Visitor registration failed: ${err.message}`, {
      body: req.body,
    });
    if (err.code === "P2002") {
      return res.status(400).json({
        success: false,
        message: "Vehicle already entered for this date",
      });
    }

    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

export const listVisitors = async (req, res) => {
  try {
    const result = await listVisitorsUseCase(req.query);

    logger.info(`Visitors list fetched by user ${req.user?.id || "unknown"}`);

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

    logger.info(`Visitor exited: ${req.params.id}`);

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

    logger.info(`Visitor cancelled: ${req.params.id}`);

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

    logger.info(`Visitor deleted: ${req.params.id}`);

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

export const exportVisitors = async (req, res) => {
  try {
    const { format } = req.query;

    if (!format || !["excel", "pdf"].includes(format)) {
      return res.status(400).json({
        success: false,
        message: "Format must be 'excel' or 'pdf'",
      });
    }

    const visitors = await exportVisitorsExcelUseCase(req.query);


    if (format === "excel") {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Visitors");

      worksheet.columns = [
        { header: "ID", key: "id", width: 10 },
        { header: "Plate Number", key: "plateNumber", width: 20 },
        { header: "Visitor Name", key: "visitorName", width: 20 },
        { header: "Status", key: "status", width: 15 },
      ];

      worksheet.addRows(visitors);

      res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      );

      res.setHeader(
        "Content-Disposition",
        "attachment; filename=visitors.xlsx",
      );

      await workbook.xlsx.write(res);
      logger.info(
        `Visitors exported to Excel by user ${req.user?.id || "unknown"}`,
      );
      return res.end();
    }

    if (format === "pdf") {
      const doc = new PDFDocument();

      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", "attachment; filename=visitors.pdf");

      doc.pipe(res);

      doc.fontSize(16).text("Visitor List", { align: "center" });
      doc.moveDown();

      visitors.forEach((v) => {
        doc
          .fontSize(10)
          .text(`ID: ${v.id}`)
          .text(`Plate: ${v.plateNumber}`)
          .text(`Name: ${v.visitorName}`)
          .text(`Status: ${v.status}`)
          .moveDown();
      });

      doc.end();
      logger.info(
        `Visitors exported to PDF by user ${req.user?.id || "unknown"}`,
      );
    }
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const getVisitorById = async (req, res) => {
  try {
    const result = await getVisitorByIdUseCase(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Visitor fetched successfully",
      data: result,
    });
  } catch (err) {
    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};

export const updateVisitor = async (req, res) => {
  try {
    const { error, value } = updateVisitorSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const result = await updateVisitorUseCase(req.params.id, value);

    logger.info(`Visitor updated: ${req.params.id}`);

    return res.status(200).json({
      success: true,
      message: "Visitor updated successfully",
      data: result,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

