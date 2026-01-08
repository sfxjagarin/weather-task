import * as Joi from 'joi';

export const ConfigValidationSchema = Joi.object({
  WEATHER_API_KEY: Joi.string().required(),
  WEATHER_BASE_URL: Joi.string().uri().required(),
});