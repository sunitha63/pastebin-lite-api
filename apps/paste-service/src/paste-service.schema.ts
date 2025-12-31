import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument } from 'mongoose';

@Schema({ timestamps: true })
export class Paste extends Document {
  @Prop({ required: true })
  content: string;

  @Prop({ default: null })
  expiresAt?: Date | null;

  @Prop({ default: null })
  maxViews?: number | null;

  @Prop({ default: 0 })
  viewsUsed: number;
}

export type PasteDocument = HydratedDocument<Paste>;

export const PasteSchema = SchemaFactory.createForClass(Paste);
