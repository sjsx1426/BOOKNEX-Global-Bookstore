import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('BOOKNEX rendering error', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-items-center bg-background px-6 text-center">
          <section>
            <p className="eyebrow mb-4">BOOKNEX</p>
            <h1 className="font-display text-4xl text-copy">A page could not be opened.</h1>
            <p className="mt-4 text-muted">Please refresh the page to try again.</p>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
