
import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service.js';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommunitiesService],
    }).compile();

    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create and store a new community', () => {
      const community = service.create({
        name: 'Kakuma Developers',
        description: 'A community for developers in Kakuma',
        type: 'Technology',
      });

      expect(community.id).toBeDefined();
      expect(community.name).toBe('Kakuma Developers');
      expect(community.description).toBe(
        'A community for developers in Kakuma',
      );
      expect(community.type).toBe('Technology');
      expect(community.createdAt).toBeInstanceOf(Date);
      expect(service.findAll()).toContainEqual(community);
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
      expect(service.findAll()).toHaveLength(2);
    });

    it('should return communities matching a search term', () => {
      const results = service.findAll('Kakuma');

      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('Kakuma Developers');
    });

    it('should search without considering letter case', () => {
      const results = service.findAll('kakuma');

      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('Kakuma Developers');
    });

    it('should return all communities when the search is empty', () => {
      expect(service.findAll('')).toHaveLength(2);
    });
  });

  describe('findOne', () => {
    it('should return a community with the requested ID', () => {
      const created = service.create({
        name: 'Kakuma Developers',
        description: 'A technology community',
        type: 'Technology',
      });

      expect(service.findOne(created.id)).toEqual(created);
    });

    it('should throw NotFoundException for an invalid ID', () => {
      expect(() => service.findOne('invalid-id')).toThrow(
        NotFoundException,
      );
    });
  });
});
