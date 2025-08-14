import { RedirectToSignIn, SignUpButton, useUser } from '@clerk/clerk-react';
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { isSignedIn, isLoaded } = useUser();

  // Wait until Clerk finishes loading
  if (!isLoaded) {
    return <p>Loading...</p>;
  }

  // Redirect if not signed in
  if (!isSignedIn) {
    return <RedirectToSignIn/>;
  }

  // If signed in, render the protected content
  return children;
};

export default ProtectedRoute;
