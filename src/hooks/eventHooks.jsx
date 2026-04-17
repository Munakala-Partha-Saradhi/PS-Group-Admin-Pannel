import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  fetchEventsList,
  fetchEventById,        // was: fetchEventDetails
  createEvent,
  updateEvent,
} from "../services/eventService";

// ── List ──────────────────────────────────────────────────────────────────────
export const useFetchEventsList = ({ type = "upcoming", enabled = true } = {}) => {
  return useQuery({
    queryKey: ["events", type],
    enabled,
    queryFn: () => fetchEventsList({ type }),
    select: (res) => res?.events ?? [],
  });
};

// ── Detail ────────────────────────────────────────────────────────────────────
export const useFetchEventDetails = ({ eventId, enabled = true } = {}) => {
  return useQuery({
    queryKey: ["eventDetail", eventId],
    enabled: !!eventId && enabled,
    queryFn: () => fetchEventById(eventId),
    select: (res) => res?.event ?? null,
  });
};

// ── Registration (mock stubs — no-op until backend is ready) ──────────────────
export const useFetchEventRegistration = ({ eventId, enabled = true } = {}) => {
  return useQuery({
    queryKey: ["eventRegistration", eventId],
    enabled: false,   // disabled in admin — no registration needed
    queryFn: () => Promise.resolve({ already_registered: false }),
  });
};

export const usePostEventRegistration = ({ eventId } = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => Promise.resolve({ status: "success" }),
    onSuccess: () => {
      toast.success("Registration submitted!");
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
};

export const usePatchEventRegistration = ({ eventId } = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => Promise.resolve({ status: "success" }),
    onSuccess: () => {
      toast.success("Registration updated!");
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
};
