import { X } from "lucide-react";
import React from "react";

const ConfirmationModal = ({
  isOpen,
  title = "Are you sure?",
  description = "Do you really want to proceed?",
  onConfirm,
  onCancel,
  confirmText = "Yes",
  cancelText = "No",
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
        {/* Title */}
        <div className="flex justify-between">
          <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
          <X className="w-5 h-5 text-primary" onClick={onCancel} />
        </div>

        {/* Description */}
        <p className="mt-2 text-sm text-gray-600">{description}</p>

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="w-1/2 rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            className="w-1/2 rounded-md bg-bluetheme px-4 py-2 text-sm font-medium text-white"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
