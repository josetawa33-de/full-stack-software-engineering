
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';

import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { ParseObjectIdPipe } from '../../common/pipes/parse-object-id.pipe.js';

import type { UserDocument } from './schemas/user.schema.js';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  // POST /api/users
  @Post()
  create(
    @Body() data: CreateUserDto,
  ): Promise<UserDocument> {
    return this.usersService.create(data);
  }

  // GET /api/users/:id
  @Get(':id')
  findOne(
    @Param('id', ParseObjectIdPipe) id: string,
  ): Promise<UserDocument> {
    return this.usersService.findOne(id);
  }
}
