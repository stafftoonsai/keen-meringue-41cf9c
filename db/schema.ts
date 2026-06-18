import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const leads = pgTable('leads', {
  id: serial().primaryKey(),
  name: text().notNull(),
  email: text().notNull(),
  phone: text().notNull(),
  platform: text().notNull(),
  issueType: text('issue_type').notNull(),
  country: text().notNull(),
  accountType: text('account_type').notNull().default(''),
  followers: text().notNull(),
  urgency: text().notNull(),
  status: text().notNull().default('new'),
  notes: text().notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const auditLogs = pgTable('audit_logs', {
  id: serial().primaryKey(),
  action: text().notNull(),
  actor: text().notNull().default('system'),
  targetId: integer('target_id'),
  ip: text().notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})
