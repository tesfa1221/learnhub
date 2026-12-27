export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'HttpError';
  }
}

export function badRequest(message: string) {
  return new HttpError(400, message);
}

export function notFound(message = 'Not found.') {
  return new HttpError(404, message);
}

export function unauthorized(message = 'Authentication required.') {
  return new HttpError(401, message);
}

export function forbidden(message = 'You do not have permission to do that.') {
  return new HttpError(403, message);
}
