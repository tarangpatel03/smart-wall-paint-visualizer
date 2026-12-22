// Thrown for expected failures; errorHandler sends `status` and `message`.
export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}
