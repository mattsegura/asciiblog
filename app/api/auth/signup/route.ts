import { NextRequest, NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import { db } from '@/lib/db';
import { signupSchema } from '@/lib/validations/auth';
import { ApiResponse, apiSuccess, apiError } from '@/lib/api-response';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = signupSchema.parse(body);

    // Check if user already exists
    const existingUser = await db.author.findUnique({
      where: { email: validatedData.email },
    });

    if (existingUser) {
      return apiError('User with this email already exists', 409);
    }

    // Hash password
    const hashedPassword = await hash(validatedData.password, 12);

    // Create user
    const user = await db.author.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        password: hashedPassword,
        role: 'user',
        verified: false,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        verified: true,
        createdAt: true,
      },
    });

    return apiSuccess(
      {
        user,
        message: 'Account created successfully! You can now log in.',
      },
      201
    );
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return apiError('Invalid input data', 400, error);
    }

    console.error('Signup error:', error);
    return apiError('Failed to create account. Please try again.', 500);
  }
}
