import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  title?: string;
}

interface ErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Unhandled rendering error:', error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ error: null });
  };

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <div className="h-full min-h-[300px] flex flex-col items-center justify-center gap-3 p-8 text-center">
        <div className="bg-red-50 text-red-600 p-3 rounded-xl">
          <AlertTriangle size={24} />
        </div>
        <h2 className="text-base font-bold text-slate-800">
          {this.props.title ?? 'Something went wrong'}
        </h2>
        <p className="text-xs font-medium text-slate-500 max-w-sm break-words">{error.message}</p>
        <button
          onClick={this.handleReset}
          className="mt-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold"
        >
          Try again
        </button>
      </div>
    );
  }
}
