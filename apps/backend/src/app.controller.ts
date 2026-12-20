import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiInternalServerErrorResponse } from '@nestjs/swagger';
import { ApiZodResponse } from './decorators/api-zod-response.decorator';
import { serverStatusSchema } from '@repo/shared-types';

@Controller()
export class AppController {
  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(
    serverStatusSchema,
    HttpStatus.OK,
    'Retrieves the current status of the server, including uptime and timestamp.',
  )
  @ApiInternalServerErrorResponse({ description: 'Unexpected server error.' })
  getServerStatus() {
    return {
      status: 'ok',
      message: 'Server is up and running',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
    };
  }
}
