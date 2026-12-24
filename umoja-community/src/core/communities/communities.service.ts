
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import type { Model } from 'mongoose';

import { Community } from './schemas/community.schema.js';
import type { CommunityDocument } from './schemas/community.schema.js';

import {
  Membership,
  MembershipRole,
} from '../memberships/schemas/membership.schema.js';
import type { MembershipDocument } from '../memberships/schemas/membership.schema.js';

import { User } from '../users/schemas/user.schema.js';
import type { UserDocument } from '../users/schemas/user.schema.js';

import { CreateCommunityDto } from './dto/create-community.dto.js';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectModel(Community.name)
    private readonly communityModel: Model<CommunityDocument>,

    @InjectModel(Membership.name)
    private readonly membershipModel: Model<MembershipDocument>,

    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async findAll(search?: string): Promise<CommunityDocument[]> {
    const trimmedSearch = search?.trim();

    if (!trimmedSearch) {
      return this.communityModel.find().sort({ createdAt: -1 }).exec();
    }

    return this.communityModel
      .find({ $text: { $search: trimmedSearch } })
      .sort({ score: { $meta: 'textScore' } })
      .exec();
  }

  async findOne(id: string): Promise<CommunityDocument> {
    const community = await this.communityModel.findById(id).exec();

    if (!community) {
      throw new NotFoundException(
        `Community with ID ${id} not found`,
      );
    }

    return community;
  }

  async create(data: CreateCommunityDto): Promise<CommunityDocument> {
    const creator = await this.userModel.findById(data.createdBy).exec();

    if (!creator) {
      throw new NotFoundException(
        `User with ID ${data.createdBy} not found`,
      );
    }

    const slug = data.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const community = await this.communityModel.create({
      name: data.name,
      slug,
      description: data.description,
      type: data.type,
      createdBy: new Types.ObjectId(data.createdBy),
    });

    try {
      await this.membershipModel.create({
        userId: creator._id,
        communityId: community._id,
        role: MembershipRole.ADMIN,
      });
    } catch (error) {
      await this.communityModel.deleteOne({ _id: community._id });
      throw error;
    }

    return community;
  }
}
