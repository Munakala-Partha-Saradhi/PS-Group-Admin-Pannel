import { useMutation } from "@tanstack/react-query";
import { uploadFile } from "../services/uploadService";
import { toast } from "sonner";

export const useUploadSingleFile = () => {
  return useMutation({
    mutationFn: async ({ name, file }) => {
      if (!file) return null;
      const formData = new FormData();
      formData.append(name, file);
      const res = await uploadFile(formData, {
        onError: (error) => {
          toast.error(error?.message);
          console.error("Uploading failed:", error);
        },
      });

      return res?.file_url ?? null; // 👈 only return url
    },
  });
};

// ── Upload multiple files using same pattern ──────────────────
export const useUploadMultipleFiles = () => {
  return useMutation({
    mutationFn: async ({ name, files }) => {
      if (!files?.length) return [];

      const results = await Promise.all(
        files.map(async (file) => {
          if (!file) return null;
          const formData = new FormData();
          formData.append(name, file);
          const res = await uploadFile(formData, {
            onError: (error) => {
              toast.error(error?.message);
              console.error("Uploading failed:", error);
            },
          });
          return res?.file_url ?? null;
        }),
      );

      return results.filter(Boolean); // null/undefined URLs filter out
    },
  });
};
