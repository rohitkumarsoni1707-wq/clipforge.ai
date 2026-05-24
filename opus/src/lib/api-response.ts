/**
 * Standardized API response helpers
 * Ensures all API routes return consistent response shapes:
 *   Success: { data: T, message?: string }
 *   Error:   { error: string, details?: string }
 */
import { NextResponse } from 'next/server';
import { AuthError } from './auth';

/** Return a success response with standard envelope */
export function successResponse<T>(data: T, message?: string, status = 200) {
  return NextResponse.json({ data, message }, { status });
}

/** Return an error response with standard envelope */
export function errorResponse(error: string, status = 500, details?: string) {
  return NextResponse.json({ error, details }, { status });
}

/**
 * Wrap an API handler with standard error handling.
 * Catches AuthError and general errors, returning appropriate status codes.
 */
export function handleApiError(err: unknown) {
  console.error('[API Error]', err);

  if (err instanceof AuthError) {
    return errorResponse(err.message, err.statusCode);
  }

  if (err instanceof Error) {
    return errorResponse(
      err.message,
      500,
      process.env.NODE_ENV === 'development' ? err.stack : undefined
    );
  }

  return errorResponse('An unexpected error occurred', 500);
}
