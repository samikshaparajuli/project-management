import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/themeSlice";
import { Shield, Sun, Moon, Users, Trash2, CheckCircle } from "lucide-react";
import ErrorBoundary from "../components/ErrorBoundary";

export default function Settings() {
    const dispatch = useDispatch();
    const { theme } = useSelector((state) => state.theme);
    const { workspaces, currentWorkspace } = useSelector((state) => state.workspace);
    const [clearPending, setClearPending] = useState(false);

    const totalProjects = workspaces.reduce(
        (acc, ws) => acc + (ws.projects?.length || 0),
        0
    );
    const totalTasks = workspaces.reduce(
        (acc, ws) =>
            acc +
            (ws.projects?.reduce((taskAcc, p) => taskAcc + (p.tasks?.length || 0), 0) || 0),
        0
    );

    const handleReset = () => {
        if (!window.confirm("This will delete all workspaces, projects, tasks, and data. This cannot be undone.")) {
            return;
        }
        setClearPending(true);
        localStorage.removeItem("pm_workspaces");
        localStorage.removeItem("pm_currentWorkspaceId");
        setTimeout(() => {
            window.location.reload();
        }, 500);
    };

    return (
        <ErrorBoundary fallback={() => window.location.reload()}>
            <div className="max-w-2xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mb-1">
                        Settings
                    </h1>
                    <p className="text-gray-500 dark:text-zinc-400 text-sm">
                        Manage your application preferences and data.
                    </p>
                </div>
            </div>

            {/* Theme Settings */}
            <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-lg p-6">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                    <Sun className="mr-2 size-4 text-yellow-500" /> Appearance
                </h2>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => dispatch(toggleTheme())}
                            className={`p-3 rounded-lg border ${
                                theme === "light"
                                    ? "border-blue-500 bg-blue-50 text-blue-600"
                                    : "border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400"
                            } hover:bg-zinc-100 dark:hover:bg-zinc-800 transition`}
                        >
                            <Sun size={18} />
                        </button>
                        <span className="text-sm font-medium text-gray-900 dark:text-zinc-200">
                            Light Mode
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => dispatch(toggleTheme())}
                            className={`p-3 rounded-lg border ${
                                theme === "dark"
                                    ? "border-yellow-500 bg-yellow-50 text-yellow-600"
                                    : "border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400"
                            } hover:bg-zinc-100 dark:hover:bg-zinc-800 transition`}
                        >
                            <Moon size={18} />
                        </button>
                        <span className="text-sm font-medium text-gray-900 dark:text-zinc-200">
                            Dark Mode
                        </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-zinc-500 mt-2">
                        Current: {theme.charAt(0).toUpperCase() + theme.slice(1)} mode
                    </p>
                </div>
            </div>

            {/* Workspace Summary */}
            <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-lg p-6">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                    <Shield className="mr-2 size-4 text-blue-500" /> Workspace Summary
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-gray-50 dark:bg-zinc-800">
                        <p className="text-xs text-gray-500 dark:text-zinc-400 uppercase font-semibold mb-1">
                            Workspaces
                        </p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                            {workspaces.length}
                        </p>
                    </div>
                    <div className="p-4 rounded-lg bg-gray-50 dark:bg-zinc-800">
                        <p className="text-xs text-gray-500 dark:text-zinc-400 uppercase font-semibold mb-1">
                            Projects
                        </p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                            {totalProjects}
                        </p>
                    </div>
                    <div className="p-4 rounded-lg bg-gray-50 dark:bg-zinc-800">
                        <p className="text-xs text-gray-500 dark:text-zinc-400 uppercase font-semibold mb-1">
                            Total Tasks
                        </p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                            {totalTasks}
                        </p>
                    </div>
                </div>
                <p className="text-xs text-gray-500 dark:text-zinc-500 mt-4">
                    Current workspace:{" "}
                    <span className="font-medium text-blue-600 dark:text-blue-400">
                        {currentWorkspace?.name || "None"}
                    </span>
                </p>
            </div>

            {/* Danger Zone */}
            <div className="bg-white dark:bg-zinc-950 border border-red-100 dark:border-red-900/30 rounded-lg p-6">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                    <Trash2 className="mr-2 size-4 text-red-500" /> Danger Zone
                </h2>
                <p className="text-sm text-gray-600 dark:text-zinc-400 mb-4">
                    These actions are permanent and cannot be undone.
                </p>
                <button
                    onClick={handleReset}
                    disabled={clearPending}
                    className="w-full py-3 px-4 rounded-lg border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition"
                >
                    {clearPending ? "Resetting..." : "Reset All Application Data"}
                </button>
                <p className="text-xs text-gray-400 dark:text-zinc-500 mt-2">
                    This clears all localStorage data and reloads the app.
                </p>
            </div>

            {/* About */}
            <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-lg p-6">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                    <CheckCircle className="mr-2 size-4 text-green-500" /> About
                </h2>
                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-zinc-400 text-sm">Application</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                            Project Management System
                        </span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-zinc-400 text-sm">Version</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">1.0.0</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-zinc-400 text-sm">Stack</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                            React 19 + Redux Toolkit + Tailwind CSS + Vite
                        </span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-zinc-400 text-sm">Data Storage</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                            localStorage (client-side only)
                        </span>
                    </div>
                </div>
            </div>
        </div>
        </ErrorBoundary>
    );
}
