import {
  Controller,
  Get,
  Param,
  NotFoundException,
  UseGuards,
  HttpCode,
  HttpStatus,
  Patch,
  Delete,
} from '@nestjs/common';
import { HasRolePermissions } from '../guards/is-authorized.guard';
import { AuthGuard } from '@nestjs/passport';
import { GenresService } from './genres.service';
import { Roles } from '../decorators/roles.decorator';
import {
  Genre,
  Role,
  genreListSchema,
  userPublishedGenresSchema,
  publishedGenreContentSchema,
} from '@repo/shared-types';
import {
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ApiZodResponse } from '../decorators/api-zod-response.decorator';

@Controller('genres')
@ApiUnauthorizedResponse({ description: 'Authentication required.' })
@ApiInternalServerErrorResponse({ description: 'Unexpected server error.' })
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @Get(':genre/published/all')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(
    genreListSchema,
    HttpStatus.OK,
    'Returns all published content in the specified genre',
  )
  @ApiNotFoundResponse({ description: 'Genre not found.' })
  getGenre(@Param('genre') genre: Genre) {
    if (
      typeof genre !== 'string' ||
      !(Object.values(Genre) as string[]).includes(genre)
    )
      throw new NotFoundException('Genre not found');

    return this.genresService.getAllPublishedInGenre(genre);
  }

  @Get('published/:userId/all')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(
    userPublishedGenresSchema,
    HttpStatus.OK,
    'Returns published content for the specified user.',
  )
  @ApiNotFoundResponse({ description: 'User not found.' })
  getPublishedUserContent(@Param('userId') userId: string) {
    return this.genresService.getPublishedGenreContentByUserId(userId);
  }

  @Get(':publishedContentId/content')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiZodResponse(
    publishedGenreContentSchema,
    HttpStatus.OK,
    'Returns published content, or an empty response if it was not found.',
  )
  getPublishedContentById(
    @Param('publishedContentId') publishedContentId: string,
  ) {
    return this.genresService.getPublishedGenreContentById(publishedContentId);
  }

  @Patch(':publishedContentId/edit')
  @UseGuards(AuthGuard('jwt'), HasRolePermissions)
  @Roles([Role.ADMIN, Role.PRESIDENT, Role.VICE_PRESIDENT, Role.EDITOR])
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description: 'Empty response; editing is not implemented yet.',
  })
  @ApiForbiddenResponse({ description: 'Insufficient role permissions.' })
  @ApiNotFoundResponse({ description: 'Published content not found.' })
  editPublishedContent(
    @Param('publishedContentId') publishedContentId: string,
    // @Body() updateData: any,
  ) {
    // make sure to add a check to ensure the story isn't a legacy story but factor in that a legacy author may want to edit their story
    // return this.genresService.editPublishedGenreContent(publishedContentId, updateData);
  }

  @Delete(':publishedContentId/delete')
  @UseGuards(AuthGuard('jwt'), HasRolePermissions)
  @Roles([Role.ADMIN, Role.PRESIDENT, Role.VICE_PRESIDENT])
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description: 'Empty response; deletion is not implemented yet.',
  })
  @ApiForbiddenResponse({ description: 'Insufficient role permissions.' })
  @ApiNotFoundResponse({ description: 'Published content not found.' })
  deletePublishedContent(
    @Param('publishedContentId') publishedContentId: string,
    // @Body() updateData: any,
  ) {
    // make sure to add a check to ensure the story isn't a legacy story but factor in that a legacy author may want to delete their story
    // return this.genresService.deletePublishedGenreContent(publishedContentId);
  }
}
