function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let code = err.code || 'INTERNAL_SERVER_ERROR';
  let message = err.message || 'Terjadi kesalahan internal pada server';
  let details = err.details || undefined;

  if (err.code === 'P2002') {
    statusCode = 409;
    code = 'CONFLICT_UNIQUE';
    message = 'Data dengan nilai unik tersebut sudah terdaftar';
  }

  if (err.code === 'P2025') {
    statusCode = 404;
    code = 'NOT_FOUND';
    message = 'Data tidak ditemukan';
  }

  if (statusCode >= 500) {
    console.error('[ERROR 500]:', err);
    statusCode = 500;
    code = 'INTERNAL_SERVER_ERROR';
    message = 'Terjadi kesalahan internal pada server';
    details = undefined;
  }

  const payload = {
    success: false,
    error: {
      code,
      message,
      ...(details ? { details } : {}),
    },
  };

  res.status(statusCode).json(payload);
}

module.exports = errorHandler;
