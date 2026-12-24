
import { Test, TestingModule } from '@nestjs/testing';
import { CommunitiesController } from './communities.controller.js';
import { CommunitiesService } from './communities.service.js';
import { MembershipsService } from '../memberships/memberships.service.js';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;

  const communitiesService = {
    findAll: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
  };

  const membershipsService = {
    addMember: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [
        {
          provide: CommunitiesService,
          useValue: communitiesService,
        },
        {
          provide: MembershipsService,
          useValue: membershipsService,
        },
      ],
    }).compile();

    controller = module.get<CommunitiesController>(
      CommunitiesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all communities', async () => {
    const communities = [{ name: 'Kakuma Developers' }];
    communitiesService.findAll.mockResolvedValue(communities);

    await expect(controller.findAll()).resolves.toEqual(communities);
    expect(communitiesService.findAll).toHaveBeenCalledWith(undefined);
  });

  it('should return communities matching a search term', async () => {
    const communities = [{ name: 'Technology Community' }];
    communitiesService.findAll.mockResolvedValue(communities);

    await expect(controller.findAll('technology')).resolves.toEqual(
      communities,
    );
    expect(communitiesService.findAll).toHaveBeenCalledWith('technology');
  });

  it('should return a community by ID', async () => {
    const community = { name: 'Kakuma Developers' };
    communitiesService.findOne.mockResolvedValue(community);

    await expect(controller.findOne('community-id')).resolves.toEqual(
      community,
    );
  });

  it('should create a community', async () => {
    const data = {
      name: 'Kakuma Developers',
      description: 'A technology community',
      type: 'Technology',
      createdBy: '507f1f77bcf86cd799439011',
    };
    const community = { ...data, slug: 'kakuma-developers' };

    communitiesService.create.mockResolvedValue(community);

    await expect(controller.create(data)).resolves.toEqual(community);
    expect(communitiesService.create).toHaveBeenCalledWith(data);
  });

  it('should add a member to a community', async () => {
    const data = { userId: '507f1f77bcf86cd799439012' };
    const membership = { ...data, role: 'member' };

    membershipsService.addMember.mockResolvedValue(membership);

    await expect(
      controller.addMember('community-id', data),
    ).resolves.toEqual(membership);

    expect(membershipsService.addMember).toHaveBeenCalledWith(
      'community-id',
      data,
    );
  });
});
