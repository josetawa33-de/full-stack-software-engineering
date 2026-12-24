
import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { NotFoundException } from '@nestjs/common';

import { CommunitiesService } from './communities.service.js';
import { Community } from './schemas/community.schema.js';
import {
  Membership,
  MembershipRole,
} from '../memberships/schemas/membership.schema.js';
import { User } from '../users/schemas/user.schema.js';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  const communityModel = {
    find: vi.fn(),
    findById: vi.fn(),
    create: vi.fn(),
    deleteOne: vi.fn(),
  };

  const membershipModel = {
    create: vi.fn(),
  };

  const userModel = {
    findById: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CommunitiesService,
        {
          provide: getModelToken(Community.name),
          useValue: communityModel,
        },
        {
          provide: getModelToken(Membership.name),
          useValue: membershipModel,
        },
        {
          provide: getModelToken(User.name),
          useValue: userModel,
        },
      ],
    }).compile();

    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all communities', async () => {
    const communities = [{ name: 'Kakuma Developers' }];
    const query = {
      sort: vi.fn().mockReturnThis(),
      exec: vi.fn().mockResolvedValue(communities),
    };

    communityModel.find.mockReturnValue(query);

    await expect(service.findAll()).resolves.toEqual(communities);
    expect(communityModel.find).toHaveBeenCalledWith();
  });

  it('should search communities using a text search', async () => {
    const communities = [{ name: 'Technology Community' }];
    const query = {
      sort: vi.fn().mockReturnThis(),
      exec: vi.fn().mockResolvedValue(communities),
    };

    communityModel.find.mockReturnValue(query);

    await expect(service.findAll('technology')).resolves.toEqual(
      communities,
    );

    expect(communityModel.find).toHaveBeenCalledWith({
      $text: { $search: 'technology' },
    });
  });

  it('should return an empty array when no community matches', async () => {
    const query = {
      sort: vi.fn().mockReturnThis(),
      exec: vi.fn().mockResolvedValue([]),
    };

    communityModel.find.mockReturnValue(query);

    await expect(service.findAll('unknown')).resolves.toEqual([]);
  });

  it('should return a community by ID', async () => {
    const community = { name: 'Kakuma Developers' };
    const query = {
      exec: vi.fn().mockResolvedValue(community),
    };

    communityModel.findById.mockReturnValue(query);

    await expect(service.findOne('community-id')).resolves.toEqual(
      community,
    );
  });

  it('should throw NotFoundException when a community does not exist', async () => {
    const query = {
      exec: vi.fn().mockResolvedValue(null),
    };

    communityModel.findById.mockReturnValue(query);

    await expect(service.findOne('missing-id')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('should create a community and make its creator an admin', async () => {
    const creator = { _id: 'user-id' };
    const community = { _id: 'community-id', name: 'Kakuma Developers' };

    const query = {
      exec: vi.fn().mockResolvedValue(creator),
    };

    userModel.findById.mockReturnValue(query);
    communityModel.create.mockResolvedValue(community);
    membershipModel.create.mockResolvedValue({
      userId: creator._id,
      communityId: community._id,
      role: MembershipRole.ADMIN,
    });

    const data = {
      name: 'Kakuma Developers',
      description: 'A technology community',
      type: 'Technology',
      createdBy: '507f1f77bcf86cd799439011',
    };

    await expect(service.create(data)).resolves.toEqual(community);

    expect(communityModel.create).toHaveBeenCalledWith(
      expect.objectContaining({
        name: data.name,
        slug: 'kakuma-developers',
      }),
    );

    expect(membershipModel.create).toHaveBeenCalledWith(
      expect.objectContaining({
        role: MembershipRole.ADMIN,
      }),
    );
  });
});
