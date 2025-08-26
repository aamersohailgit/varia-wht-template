import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

/**
 * Middleware for logging API requests and responses
 *
 * Provides comprehensive logging of all HTTP requests including
 * method, URL, IP address, user agent, response status, and
 * response time. Logs are categorized by status code for
 * easier monitoring and debugging.
 */
@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  /** Logger instance for API-related messages */
  private readonly logger = new Logger('API');

  /**
   * Processes incoming requests and logs relevant information
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Next middleware function
   */
  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl, ip } = req;
    const userAgent = req.get('User-Agent') || '';
    const startTime = Date.now();

    // Log incoming request
    this.logger.log(`${method} ${originalUrl} - ${ip} - ${userAgent}`);

    // Log response completion with timing
    res.on('finish', () => {
      const duration = Date.now() - startTime;
      const { statusCode } = res;

      // Log based on response status
      if (statusCode >= 400) {
        this.logger.error(`${method} ${originalUrl} - ${statusCode} - ${duration}ms`);
      } else {
        this.logger.log(`${method} ${originalUrl} - ${statusCode} - ${duration}ms`);
      }
    });

    next();
  }
}
