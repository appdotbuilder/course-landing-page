import { serial, text, pgTable, timestamp, numeric, integer, boolean, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const enrollmentStatusEnum = pgEnum('enrollment_status', ['pending', 'confirmed', 'cancelled']);
export const paymentStatusEnum = pgEnum('payment_status', ['pending', 'completed', 'failed']);
export const contactFormStatusEnum = pgEnum('contact_form_status', ['new', 'responded', 'closed']);

// Courses table
export const coursesTable = pgTable('courses', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  introduction: text('introduction').notNull(),
  key_benefits: text('key_benefits').notNull(), // JSON string containing array of benefits
  target_audience: text('target_audience').notNull(),
  price: numeric('price', { precision: 10, scale: 2 }).notNull(),
  duration_hours: integer('duration_hours').notNull(),
  instructor_name: text('instructor_name').notNull(),
  instructor_bio: text('instructor_bio'), // Nullable by default
  image_url: text('image_url'), // Nullable by default
  is_published: boolean('is_published').notNull().default(false),
  enrollment_count: integer('enrollment_count').notNull().default(0),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Enrollments table
export const enrollmentsTable = pgTable('enrollments', {
  id: serial('id').primaryKey(),
  course_id: integer('course_id').references(() => coursesTable.id).notNull(),
  student_name: text('student_name').notNull(),
  student_email: text('student_email').notNull(),
  phone_number: text('phone_number'), // Nullable by default
  enrollment_date: timestamp('enrollment_date').defaultNow().notNull(),
  status: enrollmentStatusEnum('status').notNull().default('pending'),
  payment_status: paymentStatusEnum('payment_status').notNull().default('pending'),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Contact forms table
export const contactFormsTable = pgTable('contact_forms', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  message: text('message').notNull(),
  course_id: integer('course_id').references(() => coursesTable.id), // Nullable by default
  submitted_at: timestamp('submitted_at').defaultNow().notNull(),
  status: contactFormStatusEnum('status').notNull().default('new')
});

// Relations
export const coursesRelations = relations(coursesTable, ({ many }) => ({
  enrollments: many(enrollmentsTable),
  contactForms: many(contactFormsTable)
}));

export const enrollmentsRelations = relations(enrollmentsTable, ({ one }) => ({
  course: one(coursesTable, {
    fields: [enrollmentsTable.course_id],
    references: [coursesTable.id]
  })
}));

export const contactFormsRelations = relations(contactFormsTable, ({ one }) => ({
  course: one(coursesTable, {
    fields: [contactFormsTable.course_id],
    references: [coursesTable.id]
  })
}));

// TypeScript types for the table schemas
export type Course = typeof coursesTable.$inferSelect;
export type NewCourse = typeof coursesTable.$inferInsert;
export type Enrollment = typeof enrollmentsTable.$inferSelect;
export type NewEnrollment = typeof enrollmentsTable.$inferInsert;
export type ContactForm = typeof contactFormsTable.$inferSelect;
export type NewContactForm = typeof contactFormsTable.$inferInsert;

// Export all tables for proper query building
export const tables = {
  courses: coursesTable,
  enrollments: enrollmentsTable,
  contactForms: contactFormsTable
};