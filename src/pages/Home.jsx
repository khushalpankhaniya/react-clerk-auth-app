import { useUser } from '@clerk/clerk-react'
import React from 'react'

const Home = () => {
    const { isSignedIn, user, isLoaded } = useUser();

    if (!isLoaded) {
      return <p>Loading...</p>; // Wait for Clerk to load user data
    }
  
    if (!isSignedIn) {
      return <p>You are not signed in.</p>;
    }
  return (
    <div>
    <h1>Welcome, {user.fullName || user.username}!</h1>
    <p>Email: {user.primaryEmailAddress?.emailAddress}</p>
  </div>
  )
}

export default Home