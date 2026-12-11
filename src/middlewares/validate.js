import InvariantError from '../exceptions/invariant-error.js';

const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.required().validate(
      req[source],
      {
        abortEarly: false,
        allowUnknown: false,
        convert: source !== 'body',
      },
    );

    if (error) {
      const message = error.details
        .map((detail) => detail.message)
        .join(', ');

      return next(new InvariantError(message));
    }

    res.locals.validated ??= {};
    res.locals.validated[source] = value;

    return next();
  };
};

export default validate;