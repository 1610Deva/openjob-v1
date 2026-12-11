import Joi from "joi";

export const jobPayloadSchema = Joi.object({
  company_id: Joi.string().required(),

  category_id: Joi.string().required(),

  title: Joi.string().trim().required(),

  description: Joi.string().trim().required(),

  job_type: Joi.string().required(),

  experience_level: Joi.string().required(),

  location_type: Joi.string().required(),

  location_city: Joi.string().allow("", null).optional(),

  salary_min: Joi.number()
    .integer()
    .min(0)
    .max(2147483647)
    .allow(null)
    .optional(),

  salary_max: Joi.number()
    .integer()
    .min(0)
    .max(2147483647)
    .allow(null)
    .optional(),

  is_salary_visible: Joi.boolean().default(false),

  status: Joi.string().valid("open", "close").default("open"),
})
  .custom((value, helpers) => {
    const { salary_min, salary_max } = value;

    if (salary_min != null && salary_max != null && salary_min > salary_max) {
      return helpers.error("any.invalid");
    }

    return value;
  })
  .messages({
    "any.invalid": "salary_max must be greater than or equal to salary_min",
  });
  
export const jobQuerySchema = Joi.object({
  title: Joi.string()
    .trim()
    .allow('')
    .optional(),

  'company-name': Joi.string()
    .trim()
    .allow('')
    .optional(),
});