import { NextResponse } from 'next/server'
import { ZodError } from 'zod'
import { Prisma } from '@prisma/client'

// Standard API response structure
export type ApiResponse<T = any> = {
  success: boolean
  data?: T
  error?: {
    message: string
    code?: string
    details?: any
  }
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasMore: boolean
  }
}

// Success response helper
export function successResponse<T>(
  data: T,
  status = 200,
  pagination?: ApiResponse['pagination']
): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      ...(pagination && { pagination }),
    },
    { status }
  )
}

// Error response helper
export function errorResponse(
  message: string,
  status = 500,
  code?: string,
  details?: any
): NextResponse<ApiResponse> {
  return NextResponse.json(
    {
      success: false,
      error: {
        message,
        ...(code && { code }),
        ...(details && { details }),
      },
    },
    { status }
  )
}

// Handle Zod validation errors
export function handleZodError(error: ZodError): NextResponse<ApiResponse> {
  const formattedErrors = error.issues.map((err) => ({
    field: err.path.join('.'),
    message: err.message,
  }))

  return errorResponse('Validation failed', 400, 'VALIDATION_ERROR', formattedErrors)
}

// Handle Prisma errors
export function handlePrismaError(error: any): NextResponse<ApiResponse> {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2002':
        return errorResponse(
          'A record with this unique field already exists',
          409,
          'UNIQUE_CONSTRAINT_VIOLATION',
          { field: error.meta?.target }
        )
      case 'P2025':
        return errorResponse('Record not found', 404, 'NOT_FOUND')
      case 'P2003':
        return errorResponse(
          'Foreign key constraint failed',
          400,
          'FOREIGN_KEY_CONSTRAINT',
          { field: error.meta?.field_name }
        )
      default:
        return errorResponse('Database error occurred', 500, error.code)
    }
  }

  if (error instanceof Prisma.PrismaClientValidationError) {
    return errorResponse('Invalid data provided', 400, 'VALIDATION_ERROR')
  }

  return errorResponse('An unexpected error occurred', 500)
}

// Generic error handler
export function handleError(error: unknown): NextResponse<ApiResponse> {
  console.error('API Error:', error)

  if (error instanceof ZodError) {
    return handleZodError(error)
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return handlePrismaError(error)
  }

  if (error instanceof Error) {
    return errorResponse(error.message, 500)
  }

  return errorResponse('An unexpected error occurred', 500)
}
