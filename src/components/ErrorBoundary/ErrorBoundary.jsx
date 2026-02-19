import { Component } from 'react';

/**
 * ErrorBoundary - Catches React errors, shows fallback UI
 */
export default class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
    this.setState({ error });
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4 p-8 bg-netflix-black">
            <p className="text-netflix-gray text-center">
              Something went wrong. Please refresh the page.
            </p>
            {this.state.error && (
              <p className="text-red-400 text-sm max-w-md break-all">
                {this.state.error?.message}
              </p>
            )}
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-netflix-red rounded font-semibold hover:bg-netflix-red-hover transition"
            >
              Refresh
            </button>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
