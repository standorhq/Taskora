import { Dialog, DialogContent } from "@/components/ui/dialog";
import useCreateWorkspaceDialog from "@/hooks/use-create-workspace-dialog";
import CreateWorkspaceForm from "./create-workspace-form";

export default function CreateWorkspaceDialog() {
  const { open, onClose } = useCreateWorkspaceDialog();

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="sm:max-w-4xl border-0 p-0">
        <CreateWorkspaceForm onClose={onClose} />
      </DialogContent>
    </Dialog>
  );
}
