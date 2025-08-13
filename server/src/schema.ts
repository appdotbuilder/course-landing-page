import { z } from 'zod';

// Course schema
export const courseSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  introduction: z.string(),
  key_benefits: z.string(), // JSON string containing array of benefits
  target_audience: z.string(),
  price: z.number(),
  duration_hours: z.number().int(),
  instructor_name: z.string(),
  instructor_bio: z.string().nullable(),
  image_url: z.string().nullable(),
  is_published: z.boolean(),
  enrollment_count: z.number().int(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Course = z.infer<typeof courseSchema>;

// Input schema for creating courses
export const createCourseInputSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  introduction: z.string().min(1, "Introduction is required"),
  key_benefits: z.string().min(1, "Key benefits are required"), // JSON string
  target_audience: z.string().min(1, "Target audience is required"),
  price: z.number().nonnegative(),
  duration_hours: z.number().int().positive(),
  instructor_name: z.string().min(1, "Instructor name is required"),
  instructor_bio: z.string().nullable(),
  image_url: z.string().url().nullable()
});

export type CreateCourseInput = z.infer<typeof createCourseInputSchema>;

// Input schema for updating courses
export const updateCourseInputSchema = z.object({
  id: z.number(),
  title: z.string().min(1, "Title is required").optional(),
  description: z.string().min(1, "Description is required").optional(),
  introduction: z.string().min(1, "Introduction is required").optional(),
  key_benefits: z.string().min(1, "Key benefits are required").optional(),
  target_audience: z.string().min(1, "Target audience is required").optional(),
  price: z.number().nonnegative().optional(),
  duration_hours: z.number().int().positive().optional(),
  instructor_name: z.string().min(1, "Instructor name is required").optional(),
  instructor_bio: z.string().nullable().optional(),
  image_url: z.string().url().nullable().optional(),
  is_published: z.boolean().optional()
});

export type UpdateCourseInput = z.infer<typeof updateCourseInputSchema>;

// Enrollment schema
export const enrollmentSchema = z.object({
  id: z.number(),
  course_id: z.number(),
  student_name: z.string(),
  student_email: z.string().email(),
  phone_number: z.string().nullable(),
  enrollment_date: z.coerce.date(),
  status: z.enum(['pending', 'confirmed', 'cancelled']),
  payment_status: z.enum(['pending', 'completed', 'failed']),
  created_at: z.coerce.date()
});

export type Enrollment = z.infer<typeof enrollmentSchema>;

// Input schema for creating enrollments
export const createEnrollmentInputSchema = z.object({
  course_id: z.number(),
  student_name: z.string().min(1, "Student name is required"),
  student_email: z.string().email("Valid email is required"),
  phone_number: z.string().nullable()
});

export type CreateEnrollmentInput = z.infer<typeof createEnrollmentInputSchema>;

// Landing page data schema (for fetching course details for landing page)
export const landingPageDataSchema = z.object({
  course: courseSchema,
  enrollment_count: z.number().int()
});

export type LandingPageData = z.infer<typeof landingPageDataSchema>;

// Contact form schema
export const contactFormSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
  course_id: z.number().nullable(),
  submitted_at: z.coerce.date(),
  status: z.enum(['new', 'responded', 'closed'])
});

export type ContactForm = z.infer<typeof contactFormSchema>;

// Input schema for contact form submissions
export const submitContactFormInputSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  course_id: z.number().nullable()
});

export type SubmitContactFormInput = z.infer<typeof submitContactFormInputSchema>;