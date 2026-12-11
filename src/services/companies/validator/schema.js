import Joi from "joi";

export const companyPayloadSchema = Joi.object({
  name: Joi.string().trim().required(),

  location: Joi.string().trim().required(),

  description: Joi.string().allow("", null).optional(),
});
