import { ApiResponseKey } from 'src/enums/api-response-key.enum';
import { HttpStatus } from '@nestjs/common';

export class ApiResponse {
  private static getTimestamp(): string {
    return new Date().toISOString();
  }

  static ok<T>(
    data: T,
    message: string = '',
    httpStatus: number = HttpStatus.OK,
  ): Record<string, any> {
    return {
      [ApiResponseKey.STATUS]: 'success',
      [ApiResponseKey.CODE]: httpStatus,
      [ApiResponseKey.DATA]: data,
      [ApiResponseKey.MESSAGE]: message,
      [ApiResponseKey.TIMESTAMP]: this.getTimestamp(),
    };
  }

  static error<T>(
    errors: T,
    message: string,
    httpStatus: number = HttpStatus.INTERNAL_SERVER_ERROR,
  ): Record<string, any> {
    return {
      [ApiResponseKey.STATUS]: 'error',
      [ApiResponseKey.CODE]: httpStatus,
      [ApiResponseKey.ERRORS]: errors,
      [ApiResponseKey.MESSAGE]: message,
      [ApiResponseKey.TIMESTAMP]: this.getTimestamp(),
    };
  }

  static message(
    message: string,
    httpStatus: number = HttpStatus.INTERNAL_SERVER_ERROR,
  ): Record<string, any> {
    return {
      [ApiResponseKey.STATUS]:
        httpStatus === HttpStatus.OK || httpStatus === HttpStatus.CREATED
          ? 'success'
          : 'error',
      [ApiResponseKey.MESSAGE]: message,
      [ApiResponseKey.TIMESTAMP]: this.getTimestamp(),
    };
  }
}
