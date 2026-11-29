import { Reflector } from '@nestjs/core';
import { Role } from '@repo/shared-types';

export const Roles = Reflector.createDecorator<Role[]>();
