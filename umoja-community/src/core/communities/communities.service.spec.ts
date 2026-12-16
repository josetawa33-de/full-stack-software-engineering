
import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CommunitiesController } from './communities.controller.js';
import { CommunitiesService } from './communities.service.js';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;
  let service: CommunitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [CommunitiesService],
    }).compile();

    controller = module.get<CommunitiesController>(
      CommunitiesController,
    );

    service = module.get<CommunitiesService>(
      CommunitiesService,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new community', () => {
      const result = controller.create({
        name: 'Kakuma Developers',
        description: 'A community for developers in Kakuma',
        type: 'Technology',
      });

      expect(result.id).toBeDefined();
      expect(result.name).toBe('Kakuma Developers');
      expect(result.description).toBe(
        'A community for developers in Kakuma',
      );
      expect(result.type).toBe('Technology');
      expect(result.createdAt).toBeInstanceOf(Date);
    });
  });

  describe('findAll', () => {
    beforeEach(() => {
      service.create({
        name: 'Kakuma Developers',
        description: 'Technology discussions',
        type: 'Technology',
      });

      service.create({
        name: 'Education Support',
        description: 'Learning and education',
        type: 'Education',
      });
    });

    it('should return all communities', () => {
      const result = controller.findAll();

      expect(result).toHaveLength(2);
    });

    it('should search communities by name', () => {
      const result = controller.findAll('Kakuma');

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Kakuma Developers');
    });

    it('should return an empty array when no community matches', () => {
      const result = controller.findAll('Football');

      expect(result).toEqual([]);
    });
  });

  describe('findOne', () => {
    it('should return a community by ID', () => {
      const created = service.create({
        name: 'Kakuma Developers',
        description: 'Technology discussions',
        type: 'Technology',
      });

      const result = controller.findOne(created.id);

      expect(result).toEqual(created);
    });

    it('should throw NotFoundException for an invalid ID', () => {
      expect(() => controller.findOne('invalid-id')).toThrow(
        NotFoundException,
      );
    });
  });
});
