"use client";

import { useFormStatus } from "react-dom";

/** Submit button that shows "Saving…" while the form is being sent. */
export function SaveButton({ children = "Save", className = "btn btn-dark" }: { children?: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} disabled={pending}>
      {pending ? "Saving…" : children}
    </button>
  );
}

/** Delete button that asks first. */
export function DeleteButton({ label = "Delete", confirmText }: { label?: string; confirmText: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className="btn btn-danger"
      disabled={pending}
      onClick={(e) => {
        if (!confirm(confirmText)) e.preventDefault();
      }}
    >
      {label}
    </button>
  );
}
