import {
  Controller,
  Post,
  UseGuards,
  Body,
  Cookies,
  HttpCode,
  HttpStatus,
  Req,
  HttpException,
  Res,
  Get,
  Query,
  Patch,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';
import { AuthService } from './services/auth.service';
import { VerificationService } from './services/verification.service';
import type { Request, Response } from 'express';
import {
  signUpSchema,
  signInSchema,
  passwordResetSchema,
} from '@repo/shared-types';
import type {
  SignUpFormData as SignUpFormDataDto,
  SignInFormData as SignInFormDataDto,
  PasswordResetFormData as PasswordResetFormDataDto,
} from '@repo/shared-types';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from '../decorators/currentUser.decorator';
import { ApiZodResponse } from '../decorators/api-zod-response.decorator';
import { tokensResponseSchema, userSchema } from '@repo/shared-types';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly verificationService: VerificationService,
  ) {}

  @Post('sign-up')
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({
    description: 'Account created and verification email sent successfully',
  })
  @ApiBadRequestResponse({
    description: 'Invalid request or email already exists',
  })
  signUp(@Body({ schema: signUpSchema }) signUpFormDto: SignUpFormDataDto) {
    return this.authService.signUp(signUpFormDto);
  }

  @Post('sign-in')
  @HttpCode(HttpStatus.OK)
  signIn(
    @Body({ schema: signInSchema }) signInFormDto: SignInFormDataDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    return this.authService.signIn(response, signInFormDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('sign-out')
  @HttpCode(HttpStatus.OK)
  signOut(
    @Res({ passthrough: true }) response: Response,
    @Req() request: Request,
  ) {
    const user = request.user;

    if (!user) throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);

    const sid = request.cookies['sid'] as string;
    return this.authService.signOut(response, sid, user['sub'] as string);
  }

  @UseGuards(AuthGuard('jwt-refresh'))
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @Post('refresh')
  @ApiZodResponse(
    tokensResponseSchema,
    HttpStatus.OK,
    'Tokens refreshed successfully',
  )
  refreshTokens(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
    @Cookies('sid') sid: string,
  ) {
    const user = request.user!;

    return this.authService.refreshTokens(
      user['sub'] as string,
      user['refreshToken'] as string,
      sid,
      response,
    );
  }

  @Post('verify-email')
  @HttpCode(HttpStatus.OK)
  verifyEmail(
    @Body('code') code: string,
    @Res({ passthrough: true }) response: Response,
  ) {
    return this.verificationService.verifyEmail(response, code);
  }

  @Post('resend-verification-email')
  @HttpCode(HttpStatus.OK)
  resendVerificationEmail(
    @Body('email') email: string,
    @Body('newEmail') newEmail: string,
  ) {
    return this.verificationService.resendVerificationEmail(email, newEmail);
  }

  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  forgotPassword(@Body('email') email: string) {
    return this.authService.forgotPassword(email);
  }

  @Patch('reset-password')
  @HttpCode(HttpStatus.OK)
  resetPassword(
    @Body({ schema: passwordResetSchema })
    passwordResetDto: PasswordResetFormDataDto,
    @Query('token')
    token: string,
  ) {
    return this.authService.resetPassword(passwordResetDto, token);
  }

  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @Get('current-user')
  @ApiZodResponse(
    userSchema,
    HttpStatus.OK,
    'Current user data retrieved successfully',
  )
  @ApiNotFoundResponse({ description: 'User not found' })
  getCurrentUser(@CurrentUser('sub') userId: string) {
    return this.authService.getCurrentUser(userId);
  }
}
