
/* Test fetching courses from the Payload REST API */

'use client'

import { useEffect, useState } from 'react'

type Course = {
  id: number
  title: string
  code: string
  year: number
  semester: number
}

export default function TestApiPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch course records from Payload
    async function getCourses() {
      try {
        const response = await fetch('/api/courses')
        const data = await response.json()

        setCourses(data.docs)
      } catch (error) {
        console.error('Failed to fetch courses:', error)
      } finally {
        setLoading(false)
      }
    }

    getCourses()
  }, [])

  if (loading) return <p>Loading courses...</p>

  return (
    <main>
      <h1>Courses from Payload API</h1>

      {courses.map((course) => (
        <div key={course.id}>
          <h2>{course.title}</h2>
          <p>Code: {course.code}</p>
          <p>Year: {course.year}</p>
          <p>Semester: {course.semester}</p>
        </div>
      ))}
    </main>
  )
}
