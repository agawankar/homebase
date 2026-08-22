import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import TodoForm from "./TodoForm";

const NewTodoDialog = ({ open, onClose, onTodoCreated }) => {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        New todo
        <IconButton onClick={onClose} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <TodoForm
          onTodoCreated={async (todoData) => {
            await onTodoCreated(todoData);
            onClose();
          }}
        />
      </DialogContent>
    </Dialog>
  );
};

export default NewTodoDialog;
