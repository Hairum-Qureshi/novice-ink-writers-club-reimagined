import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiZodResponse } from './decorators/api-zod-response.decorator';
import { z } from 'zod';

@Controller()
export class AppController {
  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(
    z.object({
      status: z.string(),
      message: z.string(),
      timestamp: z.string(),
      uptime: z.number(),
    }),
    HttpStatus.OK,
    'Retrieves the current status of the server, including uptime and timestamp.',
  )
  getServerStatus() {
    return {
      status: 'ok',
      message: 'Server is up and running',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
    };
  }
}
