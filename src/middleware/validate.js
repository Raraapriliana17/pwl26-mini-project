function validate(schema, property = 'body') {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const err = new Error('Validasi input gagal');
      err.statusCode = 422;
      err.code = 'VALIDATION_ERROR';
      err.details = error.details.map((d) => d.message);
      return next(err);
    }

    req[property] = value;
    return next();
  };
}

module.exports = validate;
