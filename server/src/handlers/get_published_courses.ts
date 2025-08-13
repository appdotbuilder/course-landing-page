import { type Course } from '../schema';

export async function getPublishedCourses(): Promise<Course[]> {
    // This is a placeholder declaration! Real code should be implemented here.
    // The goal of this handler is fetching all published courses for course listings:
    // - Return only courses where is_published = true
    // - Include basic course information for landing page previews
    // - Order by created_at or enrollment_count
    
    return Promise.resolve([
        {
            id: 1,
            title: "Master Web Development",
            description: "Learn modern web development from scratch",
            introduction: "Welcome to the comprehensive web development course...",
            key_benefits: JSON.stringify([
                "Learn HTML, CSS, JavaScript",
                "Build responsive websites",
                "Master modern frameworks"
            ]),
            target_audience: "Beginners and intermediate developers",
            price: 299.99,
            duration_hours: 40,
            instructor_name: "John Doe",
            instructor_bio: "Senior web developer with 10+ years experience",
            image_url: "https://example.com/course1.jpg",
            is_published: true,
            enrollment_count: 150,
            created_at: new Date(),
            updated_at: new Date()
        }
    ] as Course[]);
}