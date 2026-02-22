import { Component } from 'react';

export class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('App error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            background: 'linear-gradient(-45deg, #f8fafc, #e0f2fe)',
            color: '#0B1C2D',
            fontFamily: 'Poppins, Inter, sans-serif',
          }}
        >
          <h1 style={{ fontSize: 24, marginBottom: 16 }}>Something went wrong</h1>
          <pre
            style={{
              maxWidth: 600,
              padding: 16,
              background: 'rgba(0,0,0,0.06)',
              borderRadius: 12,
              fontSize: 12,
              overflow: 'auto',
            }}
          >
            {this.state.error?.message || String(this.state.error)}
          </pre>
          <p style={{ marginTop: 16, fontSize: 14 }}>
            Try running in the client folder: <code>npm install</code> then <code>npm run dev</code>
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
