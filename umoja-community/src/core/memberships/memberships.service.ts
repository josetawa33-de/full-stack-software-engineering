
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';

import { Membership, MembershipRole } from './schemas/membership.schema.js';
import type { MembershipDocument } from './schemas/membership.schema.js';
import { Community } from '../communities/schemas/community.schema.js';
import type { CommunityDocument } from '../communities/schemas/community.schema.js';
import { User } from '../users/schemas/user.schema.js';
import type { UserDocument } from '../users/schemas/user.schema.js';
import { CreateMembershipDto } from './dto/create-membership.dto.js';

@Injectable()
export class MembershipsService {
  constructor(
    @InjectModel(Membership.name)
    private readonly membershipModel: Model<MembershipDocument>,

    @InjectModel(Community.name)
    private readonly communityModel: Model<CommunityDocument>,

    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async addMember(
    communityId: string,
    data: CreateMembershipDto,
  ): Promise<MembershipDocument> {
    const community = await this.communityModel
      .findById(communityId)
      .exec();

    if (!community) {
      throw new NotFoundException(
        `Community with ID ${communityId} not found`,
      );
    }

    const user = await this.userModel
      .findById(data.userId)
      .exec();

    if (!user) {
      throw new NotFoundException(
        `User with ID ${data.userId} not found`,
      );
    }

    return this.membershipModel.create({
      userId: user._id,
      communityId: community._id,
      role: MembershipRole.MEMBER,
    });
  }
}
