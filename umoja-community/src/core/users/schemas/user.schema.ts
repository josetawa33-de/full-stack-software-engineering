import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({ _id: false })
export class UserProfile {
  @Prop({ trim: true })
  bio?: string;

  @Prop({ trim: true })
  location?: string;

  @Prop({ trim: true })
  avatarUrl?: string;
}

export const UserProfileSchema =
  SchemaFactory.createForClass(UserProfile);

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ required: true, trim: true, lowercase: true })
  email!: string;

  @Prop({ type: UserProfileSchema, default: {} })
  profile!: UserProfile;

  @Prop({ type: [String], default: [] })
  skills!: string[];
}

export type UserDocument = HydratedDocument<User>;

export const UserSchema = SchemaFactory.createForClass(User);
