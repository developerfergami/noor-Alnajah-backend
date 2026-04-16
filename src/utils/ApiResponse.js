class ApiResponse {
  constructor({ statusCode = 200, success = true, data = null, message = '' }) {
    ((this.statusCode = statusCode), (this.success = success));
    this.data = data;
    this.message = message;
  }

  send(res) {
    return res.status(this.statusCode).json({
      success: this.success,
      message: this.message,
      data: this.data,
    });
  }

  static success(
    res,
    message = 'Success',
    data = null,
    statusCode = 200,
    meta = null
  ) {
    const response = {
      success: true,
      message,
      data,
      ...(meta && { meta }),
    };
    return res.status(statusCode).json(response);
  }

  static error(res, message = 'Error', statusCode = 500, data = null) {
    const response = {
      success: false,
      message,
      ...(data && { data }),
    };
    return res.status(statusCode).json(response);
  }
}

export default ApiResponse;

export const success = ApiResponse.success;
export const error = ApiResponse.error;
