import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Community } from './community.interface.js';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search?.trim()) {
      return this.communities;
    }

    const searchTerm = search.trim().toLowerCase();

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(searchTerm),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find(
      (community) => community.id === id,
    );

    if (!community) {
      throw new NotFoundException(
        `Community with ID ${id} not found`,
      );
    }

    return community;
  }

  create(data: {
    name: string;
    description: string;
    type: string;
  }): Community {
    const newCommunity: Community = {
      id: randomUUID(),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };

    this.communities.push(newCommunity);

    return newCommunity;
  }
}