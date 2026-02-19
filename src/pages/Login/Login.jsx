import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../hooks/useAuth';
import { useSelector } from 'react-redux';
import './Login.css';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const { user, token, login, register, resetPassword, loading, error } = useAuth();
  const currentProfile = useSelector((state) => state.profile);
  const navigate = useNavigate();

  useEffect(() => {
    if (user && token && currentProfile) navigate('/browse');
  }, [user, token, currentProfile, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === 'login') {
      const ok = await login(email, password);
      if (ok) {
        toast.success('Welcome back!');
        navigate('/profile');
      } else {
        toast.error(error || 'Login failed');
      }
    } else if (mode === 'register') {
      const ok = await register(email, password, name);
      if (ok) {
        toast.success('Account created!');
        navigate('/profile');
      } else {
        toast.error(error || 'Registration failed');
      }
    } else if (mode === 'reset') {
      const ok = await resetPassword(email);
      if (ok) {
        setResetSent(true);
        toast.success('Password reset link sent (demo)');
      } else {
        toast.error(error || 'Email not found');
      }
    }
  };

  const handleGoogleAuth = () => {
    toast('Google OAuth: configure in production', { duration: 4000 });
  };

  return (
    <div className="login-page min-h-screen">
      <div className="login-bg min-h-screen bg-cover bg-center" />
      <div className="login-content absolute inset-0 flex flex-col items-center justify-center px-4">
        <Link to="/" className="login-logo text-netflix-red font-bebas text-4xl mb-10">
          Netflix&Chill
        </Link>
        <div className="login-box glass-panel max-w-md w-full p-12 rounded">
          <h1 className="text-3xl font-bold mb-7">
            {mode === 'login' ? 'Sign In' : mode === 'register' ? 'Sign Up' : 'Reset Password'}
          </h1>
          <form onSubmit={handleSubmit}>
            {mode === 'register' && (
              <input
                type="text"
                placeholder="Display name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="login-input"
                autoComplete="name"
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="login-input"
              autoComplete="email"
            />
            {mode !== 'reset' && (
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required={mode !== 'reset'}
                className="login-input"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />
            )}
            {mode === 'reset' && resetSent && (
              <p className="text-green-400 text-sm mb-3">Check your email for reset instructions.</p>
            )}
            <button type="submit" className="login-btn netflix-btn-primary w-full h-12 rounded font-semibold" disabled={loading}>
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : mode === 'register' ? 'Sign Up' : 'Send Reset Link'}
            </button>
          </form>
          {mode !== 'reset' && (
            <button className="google-btn w-full h-12 mt-4 bg-white text-netflix-black rounded font-medium flex items-center justify-center gap-2" onClick={handleGoogleAuth}>
              <span className="font-bold">G</span> Continue with Google
            </button>
          )}
          <div className="login-links mt-6 text-center text-netflix-gray text-sm">
            {mode === 'login' && (
              <>
                <button type="button" className="text-white font-semibold ml-1 hover:underline" onClick={() => setMode('reset')}>
                  Forgot password?
                </button>
                <span className="ml-1">New to Netflix&Chill? </span>
                <button type="button" className="text-white font-semibold ml-1 hover:underline" onClick={() => setMode('register')}>
                  Sign up now.
                </button>
              </>
            )}
            {mode === 'register' && (
              <>
                <span>Already have an account? </span>
                <button type="button" className="text-white font-semibold ml-1 hover:underline" onClick={() => setMode('login')}>
                  Sign in.
                </button>
              </>
            )}
            {mode === 'reset' && (
              <button type="button" className="text-white font-semibold hover:underline" onClick={() => { setMode('login'); setResetSent(false); }}>
                Back to Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
