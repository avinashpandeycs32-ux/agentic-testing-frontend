import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../utils/api';

const FEATURES = [
  { icon: '⚡', title: 'Performance Testing',   desc: 'Lighthouse, k6, JMeter, Artillery & more' },
  { icon: '🔒', title: 'Security Scanning',     desc: 'OWASP ZAP, Nuclei, SQLMap — full DAST' },
  { icon: '♿', title: 'Accessibility Audits',  desc: 'Axe, WAVE, IBM Equal Access, pa11y' },
  { icon: '📈', title: 'Scalability Analysis',  desc: 'Burst load, chaos engineering, saturation' },
];

const EyeIcon = ({ open }) =>
  open ? (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  ) : (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  );

export default function Login() {
  const [mode,            setMode]            = useState('login');
  const [email,           setEmail]           = useState('');
  const [password,        setPassword]        = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword,    setShowPassword]    = useState(false);
  const [loading,         setLoading]         = useState(false);
  const [error,           setError]           = useState('');
  const [success,         setSuccess]         = useState('');

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Clear form state on component mount to prevent auto-population
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setError('');
    setSuccess('');
  }, []);

  const switchMode = (next) => {
    setMode(next);
    setError('');
    setSuccess('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (mode === 'register') {
      if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
      if (password.length < 6)          { setError('Password must be at least 6 characters.'); return; }
    }

    setLoading(true);
    try {
      if (mode === 'register') {
        await authAPI.register(email, password);
        setSuccess('Account created successfully! Please sign in.');
        switchMode('login');
      } else {
        const tokenResp = await authAPI.login(email, password);
        await login(tokenResp);
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 12px 10px 36px',
    borderRadius: 8,
    fontSize: 14,
    outline: 'none',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(99,102,241,0.2)',
    color: '#e2e8f0',
    transition: 'border-color 0.2s',
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: '#0a0a12', fontFamily: 'Manrope, sans-serif' }}
    >
      {/* ── Left Brand Panel ── */}
      <div
        className="hidden lg:flex lg:w-5/12 xl:w-2/5 flex-col justify-between p-12 relative overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #0d0d1e 0%, #131328 60%, #0a0a18 100%)',
          borderRight: '1px solid rgba(99,102,241,0.12)',
        }}
      >
        {/* Ambient orbs */}
        <div
          className="absolute"
          style={{
            top: '-10%', left: '-15%', width: 420, height: 420, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: '-5%', right: '-10%', width: 360, height: 360, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center space-x-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
          >
            <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
              <path d="M16 8L24 12V20L16 24L8 20V12L16 8Z" fill="white" />
              <circle cx="16" cy="16" r="3" fill="#6366f1" />
            </svg>
          </div>
          <span
            className="text-xl font-bold text-white"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            WebTesting
          </span>
        </div>

        {/* Headline + Features */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-10">
          <h1
            className="text-4xl font-bold leading-tight mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <span style={{ color: '#f1f5f9' }}>The complete</span>
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #c084fc 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              AI testing platform
            </span>
          </h1>
          <p className="text-sm mb-10" style={{ color: '#64748b', lineHeight: 1.7 }}>
            Run 8 types of automated AI-agent tests — performance, security,
            accessibility, scalability, reliability, stability, efficiency & usability.
          </p>

          <div className="space-y-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="flex items-start space-x-3 rounded-xl p-3"
                style={{
                  background: 'rgba(99,102,241,0.06)',
                  border: '1px solid rgba(99,102,241,0.1)',
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
                  style={{ background: 'rgba(99,102,241,0.15)' }}
                >
                  {f.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold" style={{ color: '#e2e8f0' }}>{f.title}</div>
                  <div className="text-xs mt-0.5" style={{ color: '#475569' }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social proof */}
        <div className="relative z-10">
          <div className="flex items-center space-x-3">
            <div className="flex -space-x-2">
              {['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b'].map((c, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: c, borderColor: '#0d0d1e' }}
                >
                  {['A', 'B', 'C', 'D'][i]}
                </div>
              ))}
            </div>
            <span className="text-xs" style={{ color: '#475569' }}>
              Trusted by <span style={{ color: '#818cf8', fontWeight: 600 }}>500+</span> developers
            </span>
          </div>
        </div>
      </div>

      {/* ── Right Form Panel ── */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-14">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center space-x-2 mb-8">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
            >
              <svg className="w-5 h-5" viewBox="0 0 32 32" fill="none">
                <path d="M16 8L24 12V20L16 24L8 20V12L16 8Z" fill="white" />
                <circle cx="16" cy="16" r="3" fill="#6366f1" />
              </svg>
            </div>
            <span className="text-lg font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              WebTesting
            </span>
          </div>

          {/* Card */}
          <div
            className="rounded-2xl p-8"
            style={{
              background: 'rgba(14,14,25,0.85)',
              border: '1px solid rgba(99,102,241,0.18)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 24px 80px -20px rgba(0,0,0,0.6)',
            }}
          >
            {/* Tab switcher */}
            <div
              className="flex rounded-xl p-1 mb-7"
              style={{ background: 'rgba(255,255,255,0.04)' }}
            >
              {[
                { id: 'login',    label: 'Sign In' },
                { id: 'register', label: 'Create Account' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => switchMode(tab.id)}
                  className="flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
                  style={{
                    background: mode === tab.id
                      ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                      : 'transparent',
                    color: mode === tab.id ? '#fff' : '#64748b',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <h2
              className="text-2xl font-bold mb-1"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#f1f5f9' }}
            >
              {mode === 'login' ? 'Welcome back' : 'Get started free'}
            </h2>
            <p className="text-sm mb-6" style={{ color: '#64748b' }}>
              {mode === 'login'
                ? 'Sign in to your account to continue'
                : 'Create your account — no credit card required'}
            </p>

            {/* Alerts */}
            {error && (
              <div
                className="mb-4 px-4 py-3 rounded-lg text-sm flex items-start space-x-2"
                style={{
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.25)',
                  color: '#fca5a5',
                }}
              >
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span>{error}</span>
              </div>
            )}
            {success && (
              <div
                className="mb-4 px-4 py-3 rounded-lg text-sm flex items-start space-x-2"
                style={{
                  background: 'rgba(34,197,94,0.08)',
                  border: '1px solid rgba(34,197,94,0.25)',
                  color: '#86efac',
                }}
              >
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: '#94a3b8' }}>
                  Email address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="w-4 h-4" style={{ color: '#475569' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                    style={inputStyle}
                    onFocus={(e)  => (e.target.style.borderColor = 'rgba(99,102,241,0.6)')}
                    onBlur={(e)   => (e.target.style.borderColor = 'rgba(99,102,241,0.2)')}
                    autoComplete="username"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck="false"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium" style={{ color: '#94a3b8' }}>Password</label>
                  {mode === 'login' && (
                    <button type="button" className="text-xs" style={{ color: '#6366f1', background: 'none', border: 'none', cursor: 'pointer' }}>
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="w-4 h-4" style={{ color: '#475569' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    style={{ ...inputStyle, paddingRight: 40 }}
                    onFocus={(e)  => (e.target.style.borderColor = 'rgba(99,102,241,0.6)')}
                    onBlur={(e)   => (e.target.style.borderColor = 'rgba(99,102,241,0.2)')}
                    autoComplete="current-password"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck="false"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    style={{ color: '#475569', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
              </div>

              {/* Confirm Password — register only */}
              {mode === 'register' && (
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: '#94a3b8' }}>
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-4 h-4" style={{ color: '#475569' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      style={inputStyle}
                      onFocus={(e)  => (e.target.style.borderColor = 'rgba(99,102,241,0.6)')}
                      onBlur={(e)   => (e.target.style.borderColor = 'rgba(99,102,241,0.2)')}
                      autoComplete="new-password"
                      autoCorrect="off"
                      autoCapitalize="off"
                      spellCheck="false"
                    />
                  </div>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg text-sm font-semibold text-white flex items-center justify-center space-x-2 mt-2 transition-all duration-200"
                style={{
                  background: loading
                    ? 'rgba(99,102,241,0.45)'
                    : 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  boxShadow: loading ? 'none' : '0 4px 20px rgba(99,102,241,0.3)',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  border: 'none',
                }}
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>{mode === 'login' ? 'Signing in…' : 'Creating account…'}</span>
                  </>
                ) : (
                  <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-xs" style={{ color: '#475569' }}>
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
                style={{ color: '#818cf8', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {mode === 'login' ? 'Create one' : 'Sign in'}
              </button>
            </p>
          </div>

          <p className="mt-5 text-center text-xs" style={{ color: '#1e293b' }}>
            By continuing you agree to our{' '}
            <span style={{ color: '#6366f1', cursor: 'pointer' }}>Terms of Service</span>
            {' '}and{' '}
            <span style={{ color: '#6366f1', cursor: 'pointer' }}>Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
}
