import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export enum MembershipRole {
  ADMIN = 'admin',
  MEMBER = 'member',
}

@Schema({ timestamps: true })
export class Membership {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Community', required: true })
  communityId!: Types.ObjectId;

  @Prop({
    required: true,
    enum: MembershipRole,
    default: MembershipRole.MEMBER,
  })
  role!: MembershipRole;
}

export type MembershipDocument = HydratedDocument<Membership>;

export const MembershipSchema =
  SchemaFactory.createForClass(Membership);

MembershipSchema.index(
  { userId: 1, communityId: 1 },
  { unique: true },
);
