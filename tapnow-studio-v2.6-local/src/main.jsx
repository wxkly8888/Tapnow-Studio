import React from 'react';
import ReactDOM from 'react-dom/client';
import TapnowApp from './app';
import './styles.css';

class AppErrorBoundary extends React.Component {
	constructor(props) {
		super(props);
		this.state = { hasError: false, message: '' };
	}

	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			message: error?.stack || error?.message || String(error),
		};
	}

	render() {
		if (this.state.hasError) {
			return (
				<div style={{
					minHeight: '100vh',
					background: '#09090b',
					color: '#f4f4f5',
					padding: '24px',
					fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
					whiteSpace: 'pre-wrap',
				}}>
					<h2 style={{ marginTop: 0 }}>Tapnow Studio Runtime Error</h2>
					<div>{this.state.message}</div>
				</div>
			);
		}
		return this.props.children;
	}
}

ReactDOM.createRoot(document.getElementById('root')).render(
	<AppErrorBoundary>
		<TapnowApp />
	</AppErrorBoundary>
);
