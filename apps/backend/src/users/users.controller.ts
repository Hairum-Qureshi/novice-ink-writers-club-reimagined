import {
  Controller,
  UseGuards,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  UseInterceptors,
  UploadedFile,
  Body,
  Delete,
  Res,
  Req,
} from '@nestjs/common';
import { ApiZodResponse } from '../decorators/api-zod-response.decorator';
import { ApiNotFoundResponse } from '@nestjs/swagger';
import type { Response, Request } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { UsersService } from './users.service';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from '../decorators/currentUser.decorator';
import type { UserSettingsFormData as UserSettingsFormDto } from '@repo/shared-types';
import { userSettingsSchema, userSchema } from '@repo/shared-types';
import { LegacyProfileGuard } from '../guards/legacy-profile.guard';
import { z } from 'zod';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get('all')
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(z.array(userSchema), HttpStatus.OK, 'Retrieves all users.')
  getAllUsers() {
    return this.usersService.getAllUsers();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(userSchema, HttpStatus.OK, 'Retrieves a user by ID.')
  getUserById(@Param('id') id: string) {
    return this.usersService.getUserById(id);
  }

  @Patch('update-pfp')
  @UseGuards(AuthGuard('jwt'), LegacyProfileGuard)
  @UseInterceptors(FileInterceptor('profile-picture'))
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(
    userSchema,
    HttpStatus.OK,
    'Updates the profile picture of the current user.',
  )
  @ApiNotFoundResponse({ description: 'User not found.' })
  updateProfilePicture(
    @CurrentUser('sub') currUserId: string,
    @UploadedFile() profilePictureFile: Express.Multer.File,
  ) {
    return this.usersService.uploadProfilePicture(
      currUserId,
      profilePictureFile,
    );
  }

  @Patch('update-backdrop')
  @UseGuards(AuthGuard('jwt'), LegacyProfileGuard)
  @UseInterceptors(FileInterceptor('backdrop-image'))
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(
    userSchema,
    HttpStatus.OK,
    'Updates the backdrop image of the current user.',
  )
  @ApiNotFoundResponse({ description: 'User not found.' })
  updateBackdrop(
    @CurrentUser('sub') currUserId: string,
    @UploadedFile() backdropPictureFile: Express.Multer.File,
  ) {
    return this.usersService.uploadBackdrop(currUserId, backdropPictureFile);
  }

  @Patch('update-user')
  @UseGuards(AuthGuard('jwt'), LegacyProfileGuard)
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(
    userSchema,
    HttpStatus.OK,
    'Updates the current user settings.',
  )
  updateUser(
    @CurrentUser('sub') currUserId: string,
    @Body({ schema: userSettingsSchema }) signInFormDto: UserSettingsFormDto,
  ) {
    return this.usersService.updateUser(currUserId, signInFormDto);
  }

  @Delete('delete-account')
  @UseGuards(AuthGuard('jwt'), LegacyProfileGuard)
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(
    z.object({ message: z.string() }),
    HttpStatus.OK,
    'Returns a message indicating user account deletion is successful.',
  )
  @ApiNotFoundResponse({ description: 'User not found.' })
  deleteAccount(
    @CurrentUser('sub') currUserId: string,
    @Res({ passthrough: true }) res: Response,
    @Req() request: Request,
  ) {
    const sid = request.cookies['sid'] as string;

    return this.usersService.deleteAccount(currUserId, res, sid);
  }
}
