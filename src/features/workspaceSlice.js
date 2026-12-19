import { createSlice } from "@reduxjs/toolkit";
import { dummyWorkspaces } from "../assets/assets";

const STORAGE_KEY = "pm_workspaces";

const loadWorkspacesFromStorage = () => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
        }
    } catch {
        // ignore invalid storage data
    }
    return null;
};

const savedWorkspaces = loadWorkspacesFromStorage();
const initialWorkspaces = savedWorkspaces || dummyWorkspaces || [];

const savedWorkspaceId = localStorage.getItem("pm_currentWorkspaceId");
const initialWorkspace =
    initialWorkspaces.find((w) => w.id === savedWorkspaceId) || initialWorkspaces[0] || null;

const initialState = {
    workspaces: initialWorkspaces,
    currentWorkspace: initialWorkspace,
    loading: false,
};

const saveWorkspaces = (workspaces) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(workspaces));
    } catch {
        // ignore storage errors
    }
};

const workspaceSlice = createSlice({
    name: "workspace",
    initialState,
    reducers: {
        setWorkspaces: (state, action) => {
            state.workspaces = action.payload;
            saveWorkspaces(state.workspaces);
        },
        setCurrentWorkspace: (state, action) => {
            localStorage.setItem("pm_currentWorkspaceId", action.payload);
            state.currentWorkspace = state.workspaces.find((w) => w.id === action.payload);
        },
        addWorkspace: (state, action) => {
            state.workspaces.push(action.payload);

            // set current workspace to the new workspace
            if (state.currentWorkspace?.id !== action.payload.id) {
                state.currentWorkspace = action.payload;
            }
            saveWorkspaces(state.workspaces);
        },
        updateWorkspace: (state, action) => {
            state.workspaces = state.workspaces.map((w) =>
                w.id === action.payload.id ? action.payload : w
            );

            // if current workspace is updated, set it to the updated workspace
            if (state.currentWorkspace?.id === action.payload.id) {
                state.currentWorkspace = action.payload;
            }
            saveWorkspaces(state.workspaces);
        },
        deleteWorkspace: (state, action) => {
            state.workspaces = state.workspaces.filter((w) => w.id !== action.payload);

            // if current workspace is deleted, reset to the first available workspace
            if (state.currentWorkspace?.id === action.payload) {
                state.currentWorkspace = state.workspaces[0] || null;
                if (state.currentWorkspace) {
                    localStorage.setItem("pm_currentWorkspaceId", state.currentWorkspace.id);
                } else {
                    localStorage.removeItem("pm_currentWorkspaceId");
                }
            }
            saveWorkspaces(state.workspaces);
        },
        addProject: (state, action) => {
            if (!state.currentWorkspace) return;
            state.currentWorkspace.projects.push(action.payload);
            // find workspace by id and add project to it
            state.workspaces = state.workspaces.map((w) =>
                w.id === state.currentWorkspace.id ? { ...w, projects: w.projects.concat(action.payload) } : w
            );
            saveWorkspaces(state.workspaces);
        },
        addTask: (state, action) => {

            state.currentWorkspace.projects = state.currentWorkspace.projects.map((p) => {
                if (p.id === action.payload.projectId) {
                    p.tasks.push(action.payload);
                }
                return p;
            });

            // find workspace and project by id and add task to it
            state.workspaces = state.workspaces.map((w) =>
                w.id === state.currentWorkspace.id ? {
                    ...w, projects: w.projects.map((p) =>
                        p.id === action.payload.projectId ? { ...p, tasks: p.tasks.concat(action.payload) } : p
                    )
                } : w
            );
            saveWorkspaces(state.workspaces);
        },
        updateTask: (state, action) => {
            state.currentWorkspace.projects.map((p) => {
                if (p.id === action.payload.projectId) {
                    p.tasks = p.tasks.map((t) =>
                        t.id === action.payload.id ? action.payload : t
                    );
                }
            });
            // find workspace and project by id and update task in it
            state.workspaces = state.workspaces.map((w) =>
                w.id === state.currentWorkspace.id ? {
                    ...w, projects: w.projects.map((p) =>
                        p.id === action.payload.projectId ? {
                            ...p, tasks: p.tasks.map((t) =>
                                t.id === action.payload.id ? action.payload : t
                            )
                        } : p
                    )
                } : w
            );
            saveWorkspaces(state.workspaces);
        },
        deleteTask: (state, action) => {
            state.currentWorkspace.projects.map((p) => {
                p.tasks = p.tasks.filter((t) => !action.payload.includes(t.id));
                return p;
            });
            // find workspace and project by id and delete task from it
            state.workspaces = state.workspaces.map((w) =>
                w.id === state.currentWorkspace.id ? {
                    ...w, projects: w.projects.map((p) =>
                        p.id === action.payload.projectId ? {
                            ...p, tasks: p.tasks.filter((t) => !action.payload.includes(t.id))
                        } : p
                    )
                } : w
            );
            saveWorkspaces(state.workspaces);
        },
        updateProject: (state, action) => {
            if (!state.currentWorkspace) return;
            state.currentWorkspace.projects = state.currentWorkspace.projects.map((p) =>
                p.id === action.payload.id ? action.payload : p
            );
            state.workspaces = state.workspaces.map((w) =>
                w.id === state.currentWorkspace.id
                    ? {
                        ...w,
                        projects: w.projects.map((p) =>
                            p.id === action.payload.id ? action.payload : p
                        ),
                    }
                    : w
            );
            saveWorkspaces(state.workspaces);
        },
        deleteProject: (state, action) => {
            if (!state.currentWorkspace) return;
            state.currentWorkspace.projects = state.currentWorkspace.projects.filter(
                (p) => p.id !== action.payload
            );
            state.workspaces = state.workspaces.map((w) =>
                w.id === state.currentWorkspace.id
                    ? {
                        ...w,
                        projects: w.projects.filter((p) => p.id !== action.payload),
                    }
                    : w
            );
            saveWorkspaces(state.workspaces);
        },
        addWorkspaceMember: (state, action) => {
            if (!state.currentWorkspace) return;
            const { member } = action.payload;
            state.currentWorkspace.members = [
                ...(state.currentWorkspace.members || []),
                member,
            ];
            state.workspaces = state.workspaces.map((w) =>
                w.id === state.currentWorkspace.id
                    ? { ...w, members: [...(w.members || []), member] }
                    : w
            );
            saveWorkspaces(state.workspaces);
        },
        addProjectMember: (state, action) => {
            if (!state.currentWorkspace) return;
            const { projectId, member } = action.payload;
            state.currentWorkspace.projects = state.currentWorkspace.projects.map((p) =>
                p.id === projectId
                    ? { ...p, members: [...(p.members || []), member] }
                    : p
            );
            state.workspaces = state.workspaces.map((w) =>
                w.id === state.currentWorkspace.id
                    ? {
                        ...w,
                        projects: w.projects.map((p) =>
                            p.id === projectId
                                ? { ...p, members: [...(p.members || []), member] }
                                : p
                        ),
                    }
                    : w
            );
            saveWorkspaces(state.workspaces);
        },
        addTaskComment: (state, action) => {
            const { projectId, taskId, comment } = action.payload;
            state.workspaces = state.workspaces.map((w) =>
                w.id === state.currentWorkspace?.id ? {
                    ...w, projects: w.projects.map((p) =>
                        p.id === projectId ? {
                            ...p, tasks: p.tasks.map((t) =>
                                t.id === taskId ? {
                                    ...t,
                                    comments: [...(t.comments || []), comment]
                                } : t
                            )
                        } : p
                    )
                } : w
            );
            if (state.currentWorkspace) {
                state.currentWorkspace.projects = state.currentWorkspace.projects.map((p) =>
                    p.id === projectId ? {
                        ...p, tasks: p.tasks.map((t) =>
                            t.id === taskId ? {
                                ...t,
                                comments: [...(t.comments || []), comment]
                            } : t
                        )
                    } : p
                );
            }
            saveWorkspaces(state.workspaces);
        },
    }

});

export const { setWorkspaces, setCurrentWorkspace, addWorkspace, updateWorkspace, deleteWorkspace, addProject, addTask, updateTask, deleteTask, updateProject, deleteProject, addWorkspaceMember, addProjectMember, addTaskComment } = workspaceSlice.actions;
export default workspaceSlice.reducer;