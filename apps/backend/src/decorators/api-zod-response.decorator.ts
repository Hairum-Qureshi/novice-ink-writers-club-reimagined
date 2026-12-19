import { ApiResponse } from '@nestjs/swagger';
import { HttpStatus } from '@nestjs/common';
import { z } from 'zod';

export const ApiZodResponse = (
  schema: z.ZodType,
  status: number = HttpStatus.OK,
  description?: string,
) => {
  return ApiResponse({
    status,
    description,
    standardSchema: z.toJSONSchema(schema, {
      target: 'openapi-3.0',
    }),
  });
};
