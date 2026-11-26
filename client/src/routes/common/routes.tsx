import Dashboard from "@/page/workspace/Dashboard";
import Tasks from "@/page/workspace/Tasks";
import Members from "@/page/workspace/Members";
import Settings from "@/page/workspace/Settings";
import ProjectDetails from "@/page/workspace/ProjectDetails";
import SignIn from "@/page/auth/Sign-in";
import SignUp from "@/page/auth/Sign-up";
import GoogleOAuthFailure from "@/page/auth/GoogleOAuthFailure";
import InviteUser from "@/page/invite/InviteUser";

export const baseRoutePaths = [
  { path: "/invite/workspace/:inviteCode/join", element: <InviteUser /> },
];

export const authenticationRoutePaths = [
  { path: "/", element: <SignIn /> },
  { path: "/sign-up", element: <SignUp /> },
  { path: "/google/oauth/callback", element: <GoogleOAuthFailure /> },
];

export const protectedRoutePaths = [
  { path: "/workspace/:workspaceId", element: <Dashboard /> },
  { path: "/workspace/:workspaceId/tasks", element: <Tasks /> },
  { path: "/workspace/:workspaceId/members", element: <Members /> },
  { path: "/workspace/:workspaceId/settings", element: <Settings /> },
  { path: "/workspace/:workspaceId/project/:projectId", element: <ProjectDetails /> },
];
