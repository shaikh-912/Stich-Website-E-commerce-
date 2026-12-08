import { useState } from 'react';
import { EditorialImage } from '../components/EditorialImage';
import { EDITORIAL_IMAGES } from '../data/catalog';

interface AuthPageProps {
  onReturnToStore: () => void;
  onGoogleSignIn: () => Promise<void>;
  onOpenClientService: () => void;
}

export function AuthPage({
  onReturnToStore,
  onGoogleSignIn,
  onOpenClientService,
}: AuthPageProps) {
  const [mode, setMode] = useState<'signin' | 'create'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const isSignIn = mode === 'signin';

  const handleGoogleAuth = async () => {
    setFeedback(null);
    setLoading(true);
    try {
      await onGoogleSignIn();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to sign in with Google.';
      setFeedback(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignIn && !agreedTerms) {
      setFeedback('Please agree to the Terms of Use and Privacy Policy to continue.');
      return;
    }
    await handleGoogleAuth();
  };

  return (
    <div className="bg-surface-container-lowest text-on-surface antialiased min-h-screen flex flex-col lg:flex-row">
      {/* Left Column: Monochrome Editorial Fashion Photograph */}
      <section className="relative w-full lg:w-1/2 h-64 sm:h-80 lg:h-auto lg:min-h-screen bg-surface-container overflow-hidden flex-shrink-0">
        <EditorialImage
          src={EDITORIAL_IMAGES.authPortrait}
          alt="Black-and-white high-fashion editorial portrait of a woman in a structured tailored wool coat"
          className="w-full h-full object-cover object-center grayscale"
        />
        <div className="absolute inset-0 bg-primary/15 pointer-events-none" />
        <div className="absolute top-6 left-6 lg:top-8 lg:left-8">
          <button
            type="button"
            onClick={onReturnToStore}
            className="font-editorial text-[28px] leading-[36px] tracking-tight text-on-primary uppercase"
          >
            ATELIER NOIR
          </button>
        </div>
        <div className="hidden lg:block absolute bottom-8 left-8 right-8">
          <p className="text-[10px] leading-[12px] tracking-[0.12em] font-medium uppercase text-on-primary/80">
            Autumn / Winter Collection
          </p>
          <p className="text-[12px] leading-[18px] text-on-primary/90 mt-1">
            Quiet luxury tailored for the modern silhouette.
          </p>
        </div>
      </section>

      {/* Right Column: Minimalist Authentication Form */}
      <main className="w-full lg:w-1/2 flex flex-col justify-between px-6 py-10 sm:px-12 lg:px-20 lg:py-12 bg-surface-container-lowest">
        {/* Top Utility Bar */}
        <div className="flex justify-between items-center w-full max-w-md mx-auto">
          <button
            type="button"
            onClick={onReturnToStore}
            className="inline-flex items-center gap-2 text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface-variant hover:text-primary transition-colors duration-200"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Return to Store</span>
          </button>
          <span className="text-[10px] leading-[12px] tracking-[0.12em] font-medium uppercase text-on-surface-variant">
            Client Access
          </span>
        </div>

        {/* Centered Form Container */}
        <div className="w-full max-w-md mx-auto my-auto py-10">
          {/* Mode Toggle Tabs */}
          <div
            role="tablist"
            aria-label="Authentication mode"
            className="flex border-b border-outline-variant mb-8"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isSignIn}
              onClick={() => {
                setMode('signin');
                setFeedback(null);
              }}
              className={`flex-1 pb-3 text-left text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase transition-colors duration-200 ${
                isSignIn
                  ? 'text-primary border-b border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isSignIn}
              onClick={() => {
                setMode('create');
                setFeedback(null);
              }}
              className={`flex-1 pb-3 text-right text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase transition-colors duration-200 ${
                !isSignIn
                  ? 'text-primary border-b border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="font-editorial text-[32px] leading-[40px] lg:text-[40px] lg:leading-[48px] tracking-[-0.015em] text-primary">
              {isSignIn ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-[14px] leading-[20px] text-on-surface-variant mt-2">
              {isSignIn
                ? 'Sign in with your Google account to sync your private wardrobe, saved addresses, and order history.'
                : 'Join ATELIER NOIR for early access to seasonal collections and private appointments.'}
            </p>
          </div>

          {/* Primary Google Authentication CTA */}
          <button
            type="button"
            disabled={loading}
            onClick={handleGoogleAuth}
            className="w-full bg-primary text-on-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase px-7 py-4 hover:bg-primary-container transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-50 mb-6"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
              />
            </svg>
            <span>{loading ? 'Authenticating...' : 'Continue with Google'}</span>
          </button>

          <div className="relative flex py-2 items-center mb-6">
            <div className="flex-grow border-t border-outline-variant" />
            <span className="flex-shrink mx-4 text-[10px] tracking-[0.12em] font-medium uppercase text-on-surface-variant">
              Or Client Credentials
            </span>
            <div className="flex-grow border-t border-outline-variant" />
          </div>

          {/* Form */}
          <form onSubmit={handleFormSubmit} className="space-y-6" noValidate>
            {!isSignIn && (
              <div className="space-y-2">
                <label
                  htmlFor="full-name"
                  className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-primary"
                >
                  Full Name
                </label>
                <input
                  id="full-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Elena Vance"
                  className="w-full bg-surface-container-lowest border border-outline-variant focus:border-primary focus:outline-none px-4 py-3 text-[14px] text-primary placeholder:text-on-surface-variant/60 transition-colors duration-200"
                />
              </div>
            )}

            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-primary"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@ateliernoir.com"
                className="w-full bg-surface-container-lowest border border-outline-variant focus:border-primary focus:outline-none px-4 py-3 text-[14px] text-primary placeholder:text-on-surface-variant/60 transition-colors duration-200"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-primary"
                >
                  Password
                </label>
                {isSignIn && (
                  <button
                    type="button"
                    onClick={() =>
                      setFeedback(
                        'Private client access is secured via Google Sign-In above.',
                      )
                    }
                    className="text-[12px] text-on-surface-variant hover:text-primary underline underline-offset-4 transition-colors duration-200"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isSignIn ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-surface-container-lowest border border-outline-variant focus:border-primary focus:outline-none px-4 py-3 pr-12 text-[14px] text-primary placeholder:text-on-surface-variant/60 transition-colors duration-200"
                />
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-on-surface-variant hover:text-primary transition-colors duration-200"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {!isSignIn && (
              <div className="pt-1">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="mt-0.5 h-4 w-4 border border-primary text-primary focus:ring-0"
                  />
                  <span className="text-[12px] leading-[18px] text-on-surface-variant">
                    I agree to the Terms of Use and Privacy Policy.
                  </span>
                </label>
              </div>
            )}

            {feedback && (
              <p className="text-[12px] leading-[18px] text-on-surface border border-outline-variant bg-surface-container-low px-4 py-3">
                {feedback}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-surface-container-lowest border border-primary text-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase px-7 py-3.5 hover:bg-primary hover:text-on-primary transition-all duration-200"
              >
                {isSignIn ? 'Sign In with Google' : 'Create Account with Google'}
              </button>
            </div>
          </form>

          {/* Secondary Switch Prompt */}
          <div className="mt-8 pt-6 border-t border-outline-variant flex items-center justify-between">
            <span className="text-[12px] text-on-surface-variant">
              {isSignIn ? 'New to ATELIER NOIR?' : 'Already have an account?'}
            </span>
            <button
              type="button"
              onClick={() => {
                setMode(isSignIn ? 'create' : 'signin');
                setFeedback(null);
              }}
              className="text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-primary underline underline-offset-4 hover:opacity-70 transition-opacity duration-200"
            >
              {isSignIn ? 'Create Account' : 'Sign In'}
            </button>
          </div>
        </div>

        {/* Minimal Footer Note */}
        <div className="w-full max-w-md mx-auto pt-4 flex items-center justify-between text-on-surface-variant">
          <span className="text-[12px]">© 2025 ATELIER NOIR</span>
          <button
            type="button"
            onClick={onOpenClientService}
            className="text-[12px] hover:text-primary transition-colors duration-200"
          >
            Client Service
          </button>
        </div>
      </main>
    </div>
  );
}
