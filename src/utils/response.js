const response = (res, code, message, data = null) => {
  let status = 'success';

  if (code >= 500) {
    status = 'error';
  } else if (code >= 400) {
    status = 'failed';
  }

  return res.status(code).json({
    code,
    status,
    message,
    data,
  });
};

export default response;