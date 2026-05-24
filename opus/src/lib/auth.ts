/**
 * Auth utilities for API routes
 * Wraps Clerk's auth() to provide consistent error handling.
 */
import { auth } from '@clerk/nextjs/server';
import { prisma } from './prisma';

/**
 * Verify the current request is authenticated and return the user's Clerk ID.
 * Throws if not authenticated.
 */
export async function requireAuth(): Promise<{ userId: string }> {
  const { userId } = await auth();

  if (!userId) {
    throw new AuthError('Unauthorized: You must be signed in.', 401);
  }

  return { userId };
}

/**
 * Verify the current request is from an admin user.
 * Checks both Clerk auth and the user's role in the database.
 */
export async function requireAdmin(): Promise<{ userId: string }> {
  const { userId } = await requireAuth();

  const user = await prisma.user.findUnique({
    where: { clerkId: userId },
    select: { role: true },
  });

  if (!user || user.role !== 'ADMIN') {
    throw new AuthError('Forbidden: Admin access required.', 403);
  }

  return { userId };
}

/**
 * Get the database user record for the currently authenticated Clerk user.
 * Returns null if not authenticated or user not found in DB.
 */
export async function getDbUser(clerkId: string) {
  return prisma.user.findUnique({
    where: { clerkId },
  });
}

/** Custom error class for auth failures with HTTP status code */
export class AuthError extends Error {
  constructor(
    message: string,
    public statusCode: number = 401
  ) {
    super(message);
    this.name = 'AuthError';
  }
}
