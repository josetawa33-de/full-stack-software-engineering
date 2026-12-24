
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import {
  Membership,
  MembershipSchema,
} from './schemas/membership.schema.js';

import {
  Community,
  CommunitySchema,
} from '../communities/schemas/community.schema.js';

import {
  User,
  UserSchema,
} from '../users/schemas/user.schema.js';

import { MembershipsService } from './memberships.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Membership.name, schema: MembershipSchema },
      { name: Community.name, schema: CommunitySchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  providers: [MembershipsService],
  exports: [MembershipsService],
})
export class MembershipsModule {}
