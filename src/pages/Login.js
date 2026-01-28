import React from 'react';

function Login() {
  const handleLogin = () => {
    window.location.href = "http://localhost:5000/auth/google";
  };
  const handleLogout = () => {
  window.location.href = "http://localhost:5000/auth/logout";
};
function WelcomeBanner({ user }) {
  if (!user) return null;
  return (
    <div style={{ backgroundColor: '#e0f7fa', padding: '10px', borderRadius: '5px', marginBottom: '15px' }}>
      <h2>Welcome, {user.displayName || user.name || 'User'}!</h2>
    </div>
  );
}

  return (
       <div>
    <div>
      <h2>Login</h2>
      <button onClick={handleLogin}>Sign in with Google</button>
    </div>
    <div>
      <h2>Logout</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
    </div>
  );


}

export default Login;
