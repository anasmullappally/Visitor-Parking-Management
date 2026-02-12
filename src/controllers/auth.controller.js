import { loginSchema, signupSchema } from "../validators/auth.validator.js";
import logger from "../utils/logger.js";
import { loginUseCase, signupUseCase } from "../usecases/auth.usecase.js";

export const signup = async (req, res) => {
  try {
    const { error, value } = signupSchema.validate(req.body);

    if (error) {
      return res
        .status(400)
        .json({ success: false, message: error.details[0].message });
    }

    const result = await signupUseCase(value);

    logger.info(`User signed up: ${value.email}`);

    return res
      .status(201)
      .json({
        success: true,
        message: "User created successfully",
        data: result,
      });
  } catch (err) {
    logger.warn(`Signup failed for ${req.body.email}: ${err.message}`);
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { error, value } = loginSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const result = await loginUseCase(value);

    logger.info(`User logged in: ${value.email}`);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (err) {
    logger.warn(`Login failed for ${req.body.email}: ${err.message}`);
    return res.status(401).json({
      success: false,
      message: err.message,
    });
  }
};
