import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Event from '@/database/event.model';

/**
 * Type-safe response wrapper for consistency
 */
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  statusCode: number;
}

/**
 * GET /api/events/[slug]
 * Fetch event details by slug parameter
 * 
 * @param request - Next.js request object
 * @param params - Route parameters containing slug
 * @returns JSON response with event data or error
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
): Promise<NextResponse<ApiResponse<typeof Event>>> {
  try {
    // Extract and validate slug parameter
    const { slug } = await params;

    if (!slug || typeof slug !== 'string' || slug.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid or missing slug parameter',
          statusCode: 400,
        },
        { status: 400 }
      );
    }

    // Normalize slug (lowercase, trim)
    const normalizedSlug = slug.toLowerCase().trim();

    // Connect to MongoDB
    await connectToDatabase();

    // Query event by slug
    const event = await Event.findOne({ slug: normalizedSlug }).lean();

    // Return 404 if event not found
    if (!event) {
      return NextResponse.json(
        {
          success: false,
          error: `Event with slug "${normalizedSlug}" not found`,
          statusCode: 404,
        },
        { status: 404 }
      );
    }

    // Return event data
    return NextResponse.json(
      {
        success: true,
        data: event,
        statusCode: 200,
      },
      { status: 200 }
    );
  } catch (error) {
    // Log error for debugging (in production, use structured logging)
    console.error('Error fetching event by slug:', error);

    // Handle specific error types
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid request format',
          statusCode: 400,
        },
        { status: 400 }
      );
    }

    // Generic server error response
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error. Please try again later.',
        statusCode: 500,
      },
      { status: 500 }
    );
  }
}
