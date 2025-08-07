
import { z } from 'zod';

// Enums for the application
export const membershipStatusSchema = z.enum(['active', 'inactive']);
export const userRoleSchema = z.enum(['administrator', 'data_officer', 'viewer']);

export type MembershipStatus = z.infer<typeof membershipStatusSchema>;
export type UserRole = z.infer<typeof userRoleSchema>;

// User schema
export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string(),
  password_hash: z.string(),
  role: userRoleSchema,
  full_name: z.string(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

// User input schemas
export const createUserInputSchema = z.object({
  username: z.string().min(3).max(50),
  email: z.string().email(),
  password: z.string().min(6),
  role: userRoleSchema,
  full_name: z.string().min(1).max(100),
  is_active: z.boolean().optional().default(true)
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

export const updateUserInputSchema = z.object({
  id: z.number(),
  username: z.string().min(3).max(50).optional(),
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  role: userRoleSchema.optional(),
  full_name: z.string().min(1).max(100).optional(),
  is_active: z.boolean().optional()
});

export type UpdateUserInput = z.infer<typeof updateUserInputSchema>;

// Jamaah (congregation member) schema
export const jamaahSchema = z.object({
  id: z.number(),
  full_name: z.string(),
  address: z.string(),
  phone_number: z.string(),
  email: z.string().nullable(),
  join_date: z.coerce.date(),
  membership_status: membershipStatusSchema,
  notes: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
  created_by: z.number(),
  updated_by: z.number().nullable()
});

export type Jamaah = z.infer<typeof jamaahSchema>;

// Jamaah input schemas
export const createJamaahInputSchema = z.object({
  full_name: z.string().min(1).max(100),
  address: z.string().min(1).max(255),
  phone_number: z.string().min(1).max(20),
  email: z.string().email().nullable(),
  join_date: z.coerce.date(),
  membership_status: membershipStatusSchema.default('active'),
  notes: z.string().nullable()
});

export type CreateJamaahInput = z.infer<typeof createJamaahInputSchema>;

export const updateJamaahInputSchema = z.object({
  id: z.number(),
  full_name: z.string().min(1).max(100).optional(),
  address: z.string().min(1).max(255).optional(),
  phone_number: z.string().min(1).max(20).optional(),
  email: z.string().email().nullable().optional(),
  join_date: z.coerce.date().optional(),
  membership_status: membershipStatusSchema.optional(),
  notes: z.string().nullable().optional()
});

export type UpdateJamaahInput = z.infer<typeof updateJamaahInputSchema>;

// Login schema
export const loginInputSchema = z.object({
  username: z.string(),
  password: z.string()
});

export type LoginInput = z.infer<typeof loginInputSchema>;

// Auth response schema
export const authResponseSchema = z.object({
  user: userSchema.omit({ password_hash: true }),
  token: z.string()
});

export type AuthResponse = z.infer<typeof authResponseSchema>;

// Query filters
export const jamaahFilterSchema = z.object({
  membership_status: membershipStatusSchema.optional(),
  search: z.string().optional()
});

export type JamaahFilter = z.infer<typeof jamaahFilterSchema>;

export const userFilterSchema = z.object({
  role: userRoleSchema.optional(),
  is_active: z.boolean().optional(),
  search: z.string().optional()
});

export type UserFilter = z.infer<typeof userFilterSchema>;
