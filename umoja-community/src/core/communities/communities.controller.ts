
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';

import { CommunitiesService } from './communities.service.js';
import { MembershipsService } from '../memberships/memberships.service.js';

import { CreateCommunityDto } from './dto/create-community.dto.js';
import { CreateMembershipDto } from '../memberships/dto/create-membership.dto.js';

import { ParseObjectIdPipe } from '../../common/pipes/parse-object-id.pipe.js';

import type { CommunityDocument } from './schemas/community.schema.js';
import type { MembershipDocument } from '../memberships/schemas/membership.schema.js';

@Controller('communities')
export class CommunitiesController {
  constructor(
    private readonly communitiesService: CommunitiesService,
    private readonly membershipsService: MembershipsService,
  ) {}

  @Get()
  findAll(
    @Query('search') search?: string,
  ): Promise<CommunityDocument[]> {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  findOne(
    @Param('id', ParseObjectIdPipe) id: string,
  ): Promise<CommunityDocument> {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(
    @Body() data: CreateCommunityDto,
  ): Promise<CommunityDocument> {
    return this.communitiesService.create(data);
  }

  // POST /api/communities/:id/members
  @Post(':id/members')
  addMember(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() data: CreateMembershipDto,
  ): Promise<MembershipDocument> {
    return this.membershipsService.addMember(id, data);
  }
}
