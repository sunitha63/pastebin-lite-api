import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Paste, PasteDocument } from './paste-service.schema';

@Injectable()
export class PasteService {
  constructor(
    @InjectModel(Paste.name)
    private readonly pasteModel: Model<PasteDocument>,
  ) {}

  async create(content: string, ttl?: number, maxViews?: number) {
    const expiresAt = ttl ? new Date(Date.now() + ttl * 1000) : null;

    return this.pasteModel.create({
      content,
      expiresAt,
      maxViews: maxViews ?? null,
      viewsUsed: 0,
    });
  }

  async fetch(id: string, now: Date) {
    const objectId = new Types.ObjectId(id);

    const paste = await this.pasteModel.findOneAndUpdate(
      {
        _id: objectId,
        $or: [{ maxViews: null }, { viewsUsed: { $lt: maxViewsSafe() } }],
      },
      { $inc: { viewsUsed: 1 } },
      {
        new: true,
        lean: false, // IMPORTANT: return mongoose document
      },
    );

    if (!paste) return null;

    // TTL check (deterministic time)
    if (paste.expiresAt && paste.expiresAt < now) {
      return null;
    }

    return paste;
  }
}

/**
 * Helper to avoid invalid $lt "$maxViews"
 */
function maxViewsSafe() {
  return Number.MAX_SAFE_INTEGER;
}
