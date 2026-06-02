import React from 'react';
import { Course } from '../data/coursesData';
import CourseDashboard from './CourseDashboard';

interface InteractiveCoursesProps {
  courses: Course[];
  onUpdateCourseProgress?: (courseId: string, exerciseId: string, completed: boolean, userAnswer: string) => void;
  onClaimCert: (course: Course) => void;
  activeUserName?: string;
  activeUserEmail?: string;
}

export default function InteractiveCourses({ 
  courses, 
  onUpdateCourseProgress, 
  onClaimCert,
  activeUserName = "Shafeev",
  activeUserEmail = "shafeev608@gmail.com"
}: InteractiveCoursesProps) {
  return (
    <CourseDashboard
      courses={courses}
      onUpdateCourseProgress={onUpdateCourseProgress}
      onClaimCert={onClaimCert}
      activeUserName={activeUserName}
      activeUserEmail={activeUserEmail}
    />
  );
}
