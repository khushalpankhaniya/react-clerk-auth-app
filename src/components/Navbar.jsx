import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton, useUser } from '@clerk/clerk-react';

const Navbar = () => {
  const { isSignedIn, user } = useUser();

  useEffect(() => {
    if (isSignedIn) {
      console.log("✅ User is logged in:", user?.fullName || user?.primaryEmailAddress?.emailAddress);
    } else {
      console.log("❌ User is NOT logged in");
    }
  }, [isSignedIn, user]);

  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1rem 2rem',
      background: '#f5f5f5',
      borderBottom: '1px solid #ddd'
    }}>
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold', fontSize: '1.2rem' }}>Home</Link>
        <Link to="/about" style={{ textDecoration: 'none', color: '#333' }}>About</Link>
        <Link to="/blog" style={{ textDecoration: 'none', color: '#333' }}>Blog</Link>
      </div>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <SignedOut>
          <SignUpButton>
            <button style={{
              padding: '0.5rem 1rem',
              border: 'none',
              background: '#007bff',
              color: '#fff',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Sign Up
            </button>
          </SignUpButton>
          <SignInButton>
            <button style={{
              padding: '0.5rem 1rem',
              border: 'none',
              background: '#28a745',
              color: '#fff',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Login
            </button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
    </nav>
  );
};

export default Navbar;
