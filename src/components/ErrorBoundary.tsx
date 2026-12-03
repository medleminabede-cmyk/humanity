import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert">
        <h1>Something went wrong</h1>
        <p>This exhibit could not be displayed.</p>
        <a className="btn" href="#/">Back to the entrance</a>
      </div>
    );
  }
}
