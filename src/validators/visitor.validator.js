import Joi from "joi";

export const createVisitorSchema = Joi.object({
  plateNumber: Joi.string().required().messages({
    "string.empty": "Plate number is required",
    "any.required": "Plate number is required",
  }),

  visitDate: Joi.date().required().messages({
    "date.base": "Visit date must be a valid date",
    "any.required": "Visit date is required",
  }),

  entryTime: Joi.date().required().messages({
    "date.base": "Entry time must be a valid datetime",
    "any.required": "Entry time is required",
  }),

  entryGate: Joi.string().required().messages({
    "string.empty": "Entry gate is required",
    "any.required": "Entry gate is required",
  }),

  visitorName: Joi.string().required().messages({
    "string.empty": "Visitor name is required",
    "any.required": "Visitor name is required",
  }),

  mobileNumber: Joi.string().required().messages({
    "string.empty": "Mobile number is required",
    "any.required": "Mobile number is required",
  }),

  purposeOfVisit: Joi.string().required().messages({
    "string.empty": "Purpose of visit is required",
    "any.required": "Purpose of visit is required",
  }),

  vehicleType: Joi.string().allow("", null).optional(),
  notes: Joi.string().allow("", null).optional(),
});


export const exitVisitorSchema = Joi.object({
  exitTime: Joi.date().required().messages({
    "date.base": "Exit time must be a valid datetime",
    "any.required": "Exit time is required",
  }),

  exitGate: Joi.string().required().messages({
    "string.empty": "Exit gate is required",
    "any.required": "Exit gate is required",
  }),
});

export const updateVisitorSchema = Joi.object({
  plateNumber: Joi.string().optional(),
  visitDate: Joi.date().optional(),
  entryTime: Joi.date().optional(),
  entryGate: Joi.string().optional(),
  visitorName: Joi.string().optional(),
  mobileNumber: Joi.string().optional(),
  purposeOfVisit: Joi.string().optional(),
  vehicleType: Joi.string().allow("", null).optional(),
  status: Joi.string().valid("ENTERED", "EXITED", "CANCELLED").optional(),
  notes: Joi.string().allow("", null).optional(),
  exitTime: Joi.date().optional(),
  exitGate: Joi.string().optional(),
});

