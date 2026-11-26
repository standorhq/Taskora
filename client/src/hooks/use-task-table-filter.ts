import { useQueryState } from "nuqs";

const useTaskTableFilter = () => {
  const [keyword, setKeyword] = useQueryState("keyword", { defaultValue: "" });
  const [projectId, setProjectId] = useQueryState("projectId", {
    defaultValue: "",
  });
  const [assignedTo, setAssignedTo] = useQueryState("assignedTo", {
    defaultValue: "",
  });
  const [priority, setPriority] = useQueryState("priority", {
    defaultValue: "",
  });
  const [status, setStatus] = useQueryState("status", { defaultValue: "" });
  const [dueDate, setDueDate] = useQueryState("dueDate", { defaultValue: "" });

  const isFiltered =
    !!keyword ||
    !!projectId ||
    !!assignedTo ||
    !!priority ||
    !!status ||
    !!dueDate;

  const onReset = () => {
    setKeyword("");
    setProjectId("");
    setAssignedTo("");
    setPriority("");
    setStatus("");
    setDueDate("");
  };

  return {
    keyword,
    setKeyword,
    projectId,
    setProjectId,
    assignedTo,
    setAssignedTo,
    priority,
    setPriority,
    status,
    setStatus,
    dueDate,
    setDueDate,
    isFiltered,
    onReset,
  };
};

export default useTaskTableFilter;
