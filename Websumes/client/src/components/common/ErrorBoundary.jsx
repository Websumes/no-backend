import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // Optionally send to logging endpoint later
    console.error('UI ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{padding:'2rem', fontFamily:'system-ui'}}>
          <h1 style={{fontSize:'1.5rem', marginBottom:'0.75rem'}}>Something went wrong.</h1>
          <p style={{marginBottom:'1rem', color:'#555'}}>The interface failed to load. Open the browser console for details. Try a hard refresh (Ctrl+Shift+R). If this persists, capture the console errors and share them.</p>
          <pre style={{background:'#f5f5f5', padding:'0.75rem', borderRadius:6, overflow:'auto', maxHeight:200, fontSize:'0.8rem'}}>
{this.state.error?.toString()}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;