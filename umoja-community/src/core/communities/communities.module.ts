
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { CommunitiesController } from './communities.controller.js';
import { CommunitiesService } from './communities.service.js';

import {
  Community,
  CommunitySchema,
} from './schemas/community.schema.js';

import {
  Membership,
  MembershipSchema,
} from '../memberships/schemas/membership.schema.js';

import {
  User,
  UserSchema,
} from '../users/schemas/user.schema.js';

import { MembershipsModule } from '../memberships/memberships.module.js';

@Module({
  imports: [
    MembershipsModule,
    MongooseModule.forFeature([
      { name: Community.name, schema: CommunitySchema },
      { name: Membership.name, schema: MembershipSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  controllers: [CommunitiesController],
  providers: [CommunitiesService],
  exports: [CommunitiesService],
})
export class CommunitiesModule {}
