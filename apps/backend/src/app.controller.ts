import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';

@Controller()
export class AppController {
  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get server status',
    description:
      'Retrieves the current status of the server, including uptime and timestamp.',
  })
  getServerStatus() {
    return {
      status: 'ok',
      message: 'Server is up and running',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
    };
  }
}
