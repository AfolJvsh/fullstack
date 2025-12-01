import mongoose, { Schema, Document, Model } from 'mongoose';

/**
 * TypeScript interface for Event document
 * Extends Mongoose Document to include timestamps
 */
export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string; // ISO format date string
  time: string; // HH:MM format
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Event Schema definition
 */
const EventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    overview: {
      type: String,
      required: [true, 'Overview is required'],
      trim: true,
    },
    image: {
      type: String,
      required: [true, 'Image is required'],
      trim: true,
    },
    venue: {
      type: String,
      required: [true, 'Venue is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    date: {
      type: String,
      required: [true, 'Date is required'],
    },
    time: {
      type: String,
      required: [true, 'Time is required'],
    },
    mode: {
      type: String,
      required: [true, 'Mode is required'],
      enum: {
        values: ['online', 'offline', 'hybrid'],
        message: 'Mode must be online, offline, or hybrid',
      },
    },
    audience: {
      type: String,
      required: [true, 'Audience is required'],
      trim: true,
    },
    agenda: {
      type: [String],
      required: [true, 'Agenda is required'],
      validate: {
        validator: (arr: string[]) => arr.length > 0,
        message: 'Agenda must contain at least one item',
      },
    },
    organizer: {
      type: String,
      required: [true, 'Organizer is required'],
      trim: true,
    },
    tags: {
      type: [String],
      required: [true, 'Tags are required'],
      validate: {
        validator: (arr: string[]) => arr.length > 0,
        message: 'At least one tag is required',
      },
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

/**
 * Generate URL-friendly slug from title
 * Converts to lowercase, replaces spaces with hyphens, removes special characters
 */
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-'); // Replace multiple hyphens with single hyphen
}

/**
 * Validate and normalize date to ISO format (YYYY-MM-DD)
 */
function normalizeDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) {
    throw new Error('Invalid date format');
  }
  return date.toISOString().split('T')[0]; // Returns YYYY-MM-DD
}

/**
 * Validate and normalize time to HH:MM format
 */
function normalizeTime(timeStr: string): string {
  // Match HH:MM or H:MM format
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):([0-5][0-9])$/;
  const match = timeStr.trim().match(timeRegex);
  
  if (!match) {
    throw new Error('Invalid time format. Expected HH:MM (24-hour format)');
  }
  
  // Pad hours with leading zero if needed
  const hours = match[1].padStart(2, '0');
  const minutes = match[2];
  
  return `${hours}:${minutes}`;
}

/**
 * Pre-save hook: Generate slug, normalize date and time
 * Only regenerates slug if title has changed
 */
EventSchema.pre('save', function () {
  // Generate slug only if title is new or modified
  if (this.isModified('title')) {
    this.slug = generateSlug(this.title);
  }

  // Normalize date if modified
  if (this.isModified('date')) {
    this.date = normalizeDate(this.date);
  }

  // Normalize time if modified
  if (this.isModified('time')) {
    this.time = normalizeTime(this.time);
  }
});

/**
 * Pre-update hooks: Handle slug generation and normalization for update operations
 * These hooks run for findOneAndUpdate, updateOne, updateMany operations
 */
EventSchema.pre('findOneAndUpdate', function () {
  const update = this.getUpdate() as Record<string, unknown>;
  
  // Handle both direct update and $set operator
  const updateData = (update.$set as Record<string, unknown>) || update;
  
  if (updateData.title) {
    updateData.slug = generateSlug(updateData.title as string);
    if (update.$set) {
      (update.$set as Record<string, unknown>).slug = updateData.slug;
    }
  }
  
  if (updateData.date) {
    updateData.date = normalizeDate(updateData.date as string);
    if (update.$set) {
      (update.$set as Record<string, unknown>).date = updateData.date;
    }
  }
  
  if (updateData.time) {
    updateData.time = normalizeTime(updateData.time as string);
    if (update.$set) {
      (update.$set as Record<string, unknown>).time = updateData.time;
    }
  }
});

EventSchema.pre('updateOne', function () {
  const update = this.getUpdate() as Record<string, unknown>;
  
  const updateData = (update.$set as Record<string, unknown>) || update;
  
  if (updateData.title) {
    updateData.slug = generateSlug(updateData.title as string);
    if (update.$set) {
      (update.$set as Record<string, unknown>).slug = updateData.slug;
    }
  }
  
  if (updateData.date) {
    updateData.date = normalizeDate(updateData.date as string);
    if (update.$set) {
      (update.$set as Record<string, unknown>).date = updateData.date;
    }
  }
  
  if (updateData.time) {
    updateData.time = normalizeTime(updateData.time as string);
    if (update.$set) {
      (update.$set as Record<string, unknown>).time = updateData.time;
    }
  }
});

// Create unique index on slug for fast lookups
EventSchema.index({ slug: 1 }, { unique: true });

// Create index on date for filtering events
EventSchema.index({ date: 1 });

/**
 * Export Event model
 * Use mongoose.models to prevent model recompilation during hot reloads
 */
const Event: Model<IEvent> =
  mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);

export default Event;