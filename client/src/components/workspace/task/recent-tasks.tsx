import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import useWorkspaceId from "@/hooks/use-workspace-id";
import { getAvatarColor, getAvatarFallbackText } from "@/lib/helper";
import { useQuery } from "@tanstack/react-query";
import { getAllTasksQueryFn } from "@/lib/api";
import { Loader } from "lucide-react";
import { format } from "date-fns";

const RecentTasks = () => {
  const workspaceId = useWorkspaceId();

  const { data, isPending } = useQuery({
    queryKey: ["all-tasks", workspaceId],
    queryFn: () =>
      getAllTasksQueryFn({ workspaceId, pageNumber: 1, pageSize: 10 }),
    enabled: !!workspaceId,
  });

  const tasks = data?.tasks || [];

  return (
    <div className="flex flex-col pt-2">
      {isPending ? (
        <Loader className="w-8 h-8 animate-spin place-self-center flex" />
      ) : null}
      {tasks.length === 0 && (
        <div className="font-semibold text-sm text-muted-foreground text-center py-5">
          No Tasks created yet
        </div>
      )}
      <ul role="list" className="space-y-2">
        {tasks.map((task) => {
          const assignee = task.assignedTo;
          const name = assignee?.name || "";
          const initials = getAvatarFallbackText(name);
          const avatarColor = getAvatarColor(name);
          return (
            <li
              key={task._id}
              className="flex items-center justify-between py-2 hover:bg-gray-50 transition-colors ease-in-out border-b last:border-0"
            >
              <div className="flex items-start gap-2">
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">
                    {task.title}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {task.dueDate ? format(task.dueDate, "PPP") : "No due date"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="capitalize">
                  {task.status?.toLowerCase().replace(/_/g, " ")}
                </Badge>
                {assignee && (
                  <Avatar className="h-7 w-7">
                    <AvatarImage src={assignee.profilePicture || ""} />
                    <AvatarFallback className={avatarColor}>
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default RecentTasks;
