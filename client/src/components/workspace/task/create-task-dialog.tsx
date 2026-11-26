import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import CreateTaskForm from "./create-task-form";
import PermissionsGuard from "@/components/resuable/permission-guard";
import { Permissions } from "@/constant";

const CreateTaskDialog = ({ projectId }: { projectId?: string }) => {
  const [open, setOpen] = useState(false);

  return (
    <PermissionsGuard requiredPermission={Permissions.CREATE_TASK}>
      <Button onClick={() => setOpen(true)}>
        <Plus />
        New Task
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Create Task</DialogTitle>
          </DialogHeader>
          <CreateTaskForm
            projectId={projectId}
            onClose={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </PermissionsGuard>
  );
};

export default CreateTaskDialog;
