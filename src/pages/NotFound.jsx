import { useNavigate } from "react-router-dom";
import { AlertCircle, Home } from "lucide-react";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="min-h-[calc(100vh-140px)] flex items-center justify-center bg-gray-50 dark:bg-zinc-950 p-6">
            <div className="max-w-md w-full text-center">
                <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-6">
                    <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Page Not Found</h1>
                <p className="text-gray-600 dark:text-zinc-400 mb-8">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="w-full py-3 px-6 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white font-medium hover:from-blue-600 hover:to-blue-700 transition flex items-center justify-center gap-2 mx-auto"
                >
                    <Home className="size-4" /> Go to Dashboard
                </button>
            </div>
        </div>
    );
}
