import { useQuery } from "@tanstack/react-query";
import { getAllTasksQueryFn } from "@/lib/api";
import useWorkspaceId from "@/hooks/use-workspace-id";
import { Loader } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAvatarColor, getAvatarFallbackText } from "@/lib/helper";
import { format } from "date-fns";
import useTaskTableFilter from "@/hooks/use-task-table-filter";
import { useParams } from "react-router-dom";

const TaskTable = () => {
  const workspaceId = useWorkspaceId();
  const param = useParams();
  const projectId = param.projectId;

  const { keyword, assignedTo, priority, status, dueDate } =
    useTaskTableFilter();

  const { data, isPending } = useQuery({
    queryKey: [
      "all-tasks",
      workspaceId,
      keyword,
      projectId,
      assignedTo,
      priority,
      status,
      dueDate,
    ],
    queryFn: () =>
      getAllTasksQueryFn({
        workspaceId,
        keyword: keyword || undefined,
        projectId: projectId || undefined,
        assignedTo: assignedTo || undefined,
        priority: priority || undefined,
        status: status || undefined,
        dueDate: dueDate || undefined,
        pageNumber: 1,
        pageSize: 20,
      }),
    enabled: !!workspaceId,
  });

  const tasks = data?.tasks || [];

  if (isPending) {
    return (
      <Loader className="w-8 h-8 animate-spin place-self-center flex mx-auto mt-10" />
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="font-semibold text-sm text-muted-foreground text-center py-10">
        No tasks found
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead>Due Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => {
            const assignee = task.assignedTo;
            const name = assignee?.name || "";
            const initials = getAvatarFallbackText(name);
            const avatarColor = getAvatarColor(name);
            return (
              <TableRow key={task._id}>
                <TableCell className="font-medium">{task.title}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="capitalize">
                    {task.status?.toLowerCase().replace(/_/g, " ")}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="capitalize">
                    {task.priority?.toLowerCase()}
                  </Badge>
                </TableCell>
                <TableCell>
                  {assignee ? (
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={assignee.profilePicture || ""} />
                        <AvatarFallback className={avatarColor}>
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{assignee.name}</span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground text-sm">
                      Unassigned
                    </span>
                  )}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {task.dueDate ? format(task.dueDate, "PPP") : "—"}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default TaskTable;
