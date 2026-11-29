import {
  Injectable,
  CanActivate,
  ExecutionContext,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { StoryRepository } from '../repositories/story.repository';
import { Roles } from '../decorators/roles.decorator';
import { Role } from '@repo/shared-types';

@Injectable()
export class HasRolePermissions implements CanActivate {
  constructor(
    private reflector: Reflector,
    private readonly storyRepository: StoryRepository,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const publishedContentId: string = context.switchToHttp().getRequest()
      .params.publishedContentId;
    const currUserRole: Role = context.switchToHttp().getRequest().user.role;
    const roles: Role[] = this.reflector.get<Role[]>(
      Roles,
      context.getHandler(),
    );

    const story =
      await this.storyRepository.getPublishedGenreContentById(
        publishedContentId,
      );

    if (!story) throw new NotFoundException('Document not found');

    if (currUserRole && roles.includes(currUserRole)) return true;

    throw new ForbiddenException(
      'You do not have permission to perform this action',
    );
  }
}
