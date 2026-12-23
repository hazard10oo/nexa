import Modal from "./Modal";

function ConfirmationDialog({
  title,
  message,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="text-sm text-muted">{message}</p>

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          autoFocus
          className="rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-text"
        >
          {cancelLabel}
        </button>
        {onConfirm && (
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600"
          >
            {confirmLabel}
          </button>
        )}
      </div>
    </Modal>
  );
}

export default ConfirmationDialog;
