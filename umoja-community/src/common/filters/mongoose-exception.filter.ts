
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import type { Request, Response } from 'express';

@Catch()
export class MongooseExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const request = context.getRequest<Request>();

    const error = exception as {
      code?: number;
      keyValue?: Record<string, unknown>;
    };

    if (error?.code === 11000) {
      response.status(409).json({
        statusCode: 409,
        message: 'A record with this unique value already exists.',
        error: 'Conflict',
        details: error.keyValue,
        path: request.url,
        timestamp: new Date().toISOString(),
      });
      return;
    }

    if (exception instanceof HttpException) {
      const exceptionResponse = exception.getResponse();

      const responseBody =
        typeof exceptionResponse === 'object' &&
        exceptionResponse !== null
          ? exceptionResponse
          : { message: exceptionResponse };

      response.status(exception.getStatus()).json({
        ...responseBody,
        path: request.url,
        timestamp: new Date().toISOString(),
      });
      return;
    }

    response.status(500).json({
      statusCode: 500,
      message: 'Internal server error',
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
