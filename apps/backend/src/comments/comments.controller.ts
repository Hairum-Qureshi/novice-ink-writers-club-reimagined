import {
  Controller,
  Post,
  UseGuards,
  HttpCode,
  HttpStatus,
  Body,
  Patch,
  Get,
  Delete,
  Param,
} from '@nestjs/common';
import { CommentsService } from './comments.service';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from '../decorators/currentUser.decorator';
import { IsOwnerGuard } from '../guards/is-owner.guard';
import {
  ApiBadRequestResponse,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ApiZodResponse } from '../decorators/api-zod-response.decorator';
import {
  changedCommentsSchema,
  commentsWithAuthorsSchema,
} from '@repo/shared-types';

@Controller('comments')
@ApiInternalServerErrorResponse({ description: 'Unexpected server error.' })
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post(':contentId/new')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ description: 'Comment created; response body is empty.' })
  @ApiBadRequestResponse({
    description: 'Comment is empty or over 500 characters.',
  })
  @ApiUnauthorizedResponse({ description: 'Authentication required.' })
  createComment(
    @CurrentUser('sub') currUserId: string,
    @Body('comment') comment: string,
    @Param('contentId') contentId: string,
  ) {
    return this.commentsService.createComment(currUserId, comment, contentId);
  }

  @Patch(':commentId/edit')
  @UseGuards(AuthGuard('jwt'), IsOwnerGuard)
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(
    changedCommentsSchema,
    HttpStatus.OK,
    'Returns the updated comments.',
  )
  @ApiBadRequestResponse({
    description: 'Comment is empty or over 500 characters.',
  })
  @ApiUnauthorizedResponse({ description: 'Authentication required.' })
  @ApiForbiddenResponse({
    description: 'The current user does not own the comment.',
  })
  @ApiNotFoundResponse({ description: 'Comment, user, or their ID not found.' })
  editComment(
    @Body('comment') comment: string,
    @Param('commentId') commentId: string,
  ) {
    return this.commentsService.editComment(comment, commentId);
  }

  @Delete(':commentId/delete')
  @UseGuards(AuthGuard('jwt'), IsOwnerGuard)
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(
    changedCommentsSchema,
    HttpStatus.OK,
    'Returns the deleted comments.',
  )
  @ApiUnauthorizedResponse({ description: 'Authentication required.' })
  @ApiForbiddenResponse({
    description: 'The current user does not own the comment.',
  })
  @ApiNotFoundResponse({ description: 'Comment, user, or their ID not found.' })
  deleteComment(@Param('commentId') commentId: string) {
    return this.commentsService.deleteComment(commentId);
  }

  @Get(':contentId/all')
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(
    commentsWithAuthorsSchema,
    HttpStatus.OK,
    'Returns comments and their authors for the specified content.',
  )
  getComments(@Param('contentId') contentId: string) {
    return this.commentsService.getComments(contentId);
  }
}
