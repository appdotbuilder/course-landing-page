import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import { 
  createCourseInputSchema, 
  updateCourseInputSchema,
  createEnrollmentInputSchema,
  submitContactFormInputSchema
} from './schema';

// Import handlers
import { getCourseLandingData } from './handlers/get_course_landing_data';
import { createEnrollment } from './handlers/create_enrollment';
import { submitContactForm } from './handlers/submit_contact_form';
import { getPublishedCourses } from './handlers/get_published_courses';
import { createCourse } from './handlers/create_course';
import { updateCourse } from './handlers/update_course';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Course landing page data - get course details for landing page
  getCourseLandingData: publicProcedure
    .input(z.object({ courseId: z.number() }))
    .query(({ input }) => getCourseLandingData(input.courseId)),

  // Get all published courses for course listings
  getPublishedCourses: publicProcedure
    .query(() => getPublishedCourses()),

  // Create new course enrollment (Call-to-Action handler)
  createEnrollment: publicProcedure
    .input(createEnrollmentInputSchema)
    .mutation(({ input }) => createEnrollment(input)),

  // Submit contact form for "Learn More" inquiries
  submitContactForm: publicProcedure
    .input(submitContactFormInputSchema)
    .mutation(({ input }) => submitContactForm(input)),

  // Admin: Create new course
  createCourse: publicProcedure
    .input(createCourseInputSchema)
    .mutation(({ input }) => createCourse(input)),

  // Admin: Update existing course
  updateCourse: publicProcedure
    .input(updateCourseInputSchema)
    .mutation(({ input }) => updateCourse(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();