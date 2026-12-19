import { useState } from "react";
import { XIcon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addWorkspace, setCurrentWorkspace } from "../features/workspaceSlice";
import toast from "react-hot-toast";

const CreateWorkspaceDialog = ({ isDialogOpen, setIsDialogOpen }) => {

    const { workspaces } = useSelector((state) => state.workspace);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [name, setName] = useState("");
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) {
            toast.error("Workspace name is required.");
            return;
        }
        const trimmed = name.trim();
        const exists = workspaces.some((ws) => ws.name.toLowerCase() === trimmed.toLowerCase());
        if (exists) {
            toast.error("A workspace with this name already exists.");
            return;
        }
        setIsSubmitting(true);
        const newWorkspace = {
            id: "org_" + Date.now(),
            name: trimmed,
            slug: trimmed.toLowerCase().replace(/\s+/g, "-"),
            description: null,
            settings: {},
            ownerId: "user_1",
            createdAt: new Date().toISOString(),
            image_url: null,
            updatedAt: new Date().toISOString(),
            members: [],
            projects: [],
            owner: { id: "user_1", name: "User", email: "user@example.com", image: null },
        };
        dispatch(addWorkspace(newWorkspace));
        dispatch(setCurrentWorkspace(newWorkspace.id));
        setIsSubmitting(false);
        setName("");
        setIsDialogOpen(false);
        toast.success("Workspace created.");
    };

    if (!isDialogOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/20 dark:bg-black/60 backdrop-blur flex items-center justify-center z-50">
            <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 w-full max-w-md text-zinc-900 dark:text-zinc-200 relative">
                <button className="absolute top-3 right-3 text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200" onClick={() => setIsDialogOpen(false)} >
                    <XIcon className="size-5" />
                </button>

                <h2 className="text-xl font-medium mb-1">Create New Workspace</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                    Organize your projects and team members in a workspace.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm mb-1">Workspace Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter workspace name"
                            className="w-full px-3 py-2 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm"
                            required
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-2 text-sm">
                        <button type="button" onClick={() => setIsDialogOpen(false)} className="px-4 py-2 rounded border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-800" >
                            Cancel
                        </button>
                        <button type="submit" disabled={isSubmitting} className="px-4 py-2 rounded bg-gradient-to-br from-blue-500 to-blue-600 text-white dark:text-zinc-200" >
                            {isSubmitting ? "Creating..." : "Create Workspace"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateWorkspaceDialog;
