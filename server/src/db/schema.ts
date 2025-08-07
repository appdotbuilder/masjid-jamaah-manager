
import { serial, text, pgTable, timestamp, boolean, pgEnum, integer } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Define enums
export const membershipStatusEnum = pgEnum('membership_status', ['active', 'inactive']);
export const userRoleEnum = pgEnum('user_role', ['administrator', 'data_officer', 'viewer']);

// Users table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  email: text('email').notNull().unique(),
  password_hash: text('password_hash').notNull(),
  role: userRoleEnum('role').notNull(),
  full_name: text('full_name').notNull(),
  is_active: boolean('is_active').notNull().default(true),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Jamaah (congregation members) table
export const jamaahTable = pgTable('jamaah', {
  id: serial('id').primaryKey(),
  full_name: text('full_name').notNull(),
  address: text('address').notNull(),
  phone_number: text('phone_number').notNull(),
  email: text('email'), // Nullable - optional field
  join_date: timestamp('join_date').notNull(),
  membership_status: membershipStatusEnum('membership_status').notNull().default('active'),
  notes: text('notes'), // Nullable - optional field
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
  created_by: integer('created_by').notNull(),
  updated_by: integer('updated_by'), // Nullable - might not be updated yet
});

// Define relations
export const usersRelations = relations(usersTable, ({ many }) => ({
  createdJamaah: many(jamaahTable, { relationName: 'jamaah_created_by' }),
  updatedJamaah: many(jamaahTable, { relationName: 'jamaah_updated_by' }),
}));

export const jamaahRelations = relations(jamaahTable, ({ one }) => ({
  createdBy: one(usersTable, {
    fields: [jamaahTable.created_by],
    references: [usersTable.id],
    relationName: 'jamaah_created_by',
  }),
  updatedBy: one(usersTable, {
    fields: [jamaahTable.updated_by],
    references: [usersTable.id],
    relationName: 'jamaah_updated_by',
  }),
}));

// TypeScript types for the table schemas
export type User = typeof usersTable.$inferSelect;
export type NewUser = typeof usersTable.$inferInsert;
export type Jamaah = typeof jamaahTable.$inferSelect;
export type NewJamaah = typeof jamaahTable.$inferInsert;

// Export all tables and relations for proper query building
export const tables = { 
  users: usersTable, 
  jamaah: jamaahTable 
};

export const tableRelations = {
  usersRelations,
  jamaahRelations
};
