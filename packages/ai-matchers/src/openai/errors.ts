export class AIServiceError extends Error {}

export class UnexpectedAnswerError extends AIServiceError {
  constructor(message: string) {
    super(message);
    this.name = 'UnexpectedAnswer';
  }
}

export class TimeoutError extends AIServiceError {}

export class BadRequestError extends AIServiceError {}
