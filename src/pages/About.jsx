import React from 'react'
import { useUser } from '@clerk/clerk-react'

const About = () => {
    const { user, isLoaded } = useUser();

    if (!isLoaded) {
      return <p>Loading...</p>; // Wait for Clerk to load user data
    }
  
  return (
    <div>
    <h1>Welcome, {user.fullName || user.username}!</h1>
    <p>Email: {user.primaryEmailAddress?.emailAddress}</p>
  </div>
  )
}

export default About