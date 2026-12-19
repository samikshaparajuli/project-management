import { Component } from "react";

export default class ErrorBoundary extends Component {
    state = { error: null };

    static getDerivedStateFromError(error) {
        return { error };
    }

    render() {
        if (this.state.error) {
            return (
                <div className="p-6 max-w-md mx-auto mt-20 text-center bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
                    <h2 className="text-lg font-medium text-red-900 dark:text-red-400 mb-2">
                        Error in Settings Page
                    </h2>
                    <pre className="text-sm text-red-700 dark:text-red-300 mb-4 whitespace-pre-wrap break-words">
                        {this.state.error.message}
                    </pre>
                    {this.props.fallback ? (
                        <button onClick={this.props.fallback} className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition">
                            Try Again
                        </button>
                    ) : null}
                </div>
            );
        }
        return this.props.children;
    }
}
