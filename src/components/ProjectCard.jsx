import { Link, useNavigate } from "react-router-dom";
import { MoreHorizontal, Edit2, Trash2 } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteProject } from "../features/workspaceSlice";
import toast from "react-hot-toast";

const statusColors = {
    PLANNING: "bg-gray-200 dark:bg-zinc-600 text-gray-900 dark:text-zinc-200",
    ACTIVE: "bg-emerald-200 dark:bg-emerald-500 text-emerald-900 dark:text-emerald-900",
    ON_HOLD: "bg-amber-200 dark:bg-amber-500 text-amber-900 dark:text-amber-900",
    COMPLETED: "bg-blue-200 dark:bg-blue-500 text-blue-900 dark:text-blue-900",
    CANCELLED: "bg-red-200 dark:bg-red-500 text-red-900 dark:text-red-900",
};

const ProjectCard = ({ project }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleEdit = () => {
        setMenuOpen(false);
        navigate(`/projectsDetail?id=${project.id}&tab=settings`);
    };

    const handleDelete = () => {
        if (!window.confirm(`Are you sure you want to delete "${project.name}"? All tasks will be removed.`)) {
            return;
        }
        dispatch(deleteProject(project.id));
        toast.success("Project deleted.");
    };

    return (
        <div className="group relative">
            <Link to={`/projectsDetail?id=${project.id}&tab=tasks`} className="bg-white dark:bg-zinc-950 dark:bg-gradient-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 border border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700 rounded-lg p-5 transition-all duration-200 block">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 dark:text-zinc-200 mb-1 truncate group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                            {project.name}
                        </h3>
                        <p className="text-gray-500 dark:text-zinc-400 text-sm line-clamp-2 mb-3">
                            {project.description || "No description"}
                        </p>
                    </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                    <span className={`px-2 py-0.5 rounded text-xs ${statusColors[project.status]}`} >
                        {project.status.replace("_", " ")}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-zinc-500 capitalize">
                        {project.priority} priority
                    </span>
                </div>

                {/* Progress */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500 dark:text-zinc-500">Progress</span>
                        <span className="text-gray-400 dark:text-zinc-400">{project.progress || 0}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-zinc-800 h-1.5 rounded">
                        <div className="h-1.5 rounded bg-blue-500" style={{ width: `${project.progress || 0}%` }} />
                    </div>
                </div>

            </Link>

            {/* Action Menu */}
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
                    className="p-2 rounded hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                >
                    <MoreHorizontal className="size-4" />
                </button>
                {menuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg py-1 z-50">
                        <button onClick={handleEdit} className="flex items-center gap-2 w-full px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800">
                            <Edit2 className="size-4" /> Edit Project
                        </button>
                        <button onClick={handleDelete} className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20">
                            <Trash2 className="size-4" /> Delete Project
                        </button>
                    </div>
                )}
            </div>

            {/* Close menu on outside click */}
            {menuOpen && (
                <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
            )}
        </div>
    );
};

export default ProjectCard;
