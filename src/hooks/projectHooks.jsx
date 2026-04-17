import { useQuery } from "@tanstack/react-query";
import { fetchProjectList, fetchProjectById } from "../services/projectService";
import { useEffect, useState, useContext, useMemo } from "react";
import Context from "../context/Context";

export const useProjects = (options = {}) => {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjectList,
    ...options,
  });
};

export const useProjectById = (id, options = {}) => {
  const { setProject } = useContext(Context);
  
  const query = useQuery({
    queryKey: ["project", id],
    queryFn: () => fetchProjectById(id),
    enabled: !!id,
    ...options,
  });

  useEffect(() => {
    if (query.data) {
      setProject(query.data);
    }
  }, [query.data, setProject]);

  return query;
};


export const useFilteredProjects = (projects, filters) => {
  return useMemo(() => {
    if (!projects || !Array.isArray(projects)) {
      return { filteredProjects: [], activeCount: 0 };
    }

    let result = [...projects];
    let count = 0;

    if (filters.status && filters.status !== "All") {
      result = result.filter(
        (p) => p.project_status?.toLowerCase() === filters.status.toLowerCase()
      );
      count++;
    }

    if (filters.budget && filters.budget !== "All") {
      // Logic for budget if necessary
      count++;
    }

    if (filters.propertyType && filters.propertyType !== "All") {
      result = result.filter(
        (p) => p.project_category?.toLowerCase() === filters.propertyType.toLowerCase()
      );
      count++;
    }

    if (filters.locations && filters.locations.length > 0) {
      result = result.filter((p) =>
        filters.locations.includes(p.locality)
      );
      count += filters.locations.length;
    }

    return { filteredProjects: result, activeCount: count };
  }, [projects, filters]);
};

// Dummy assets per project — replace with real API when ready
const DUMMY_ASSETS = {
  default: {
    count: { total: 8, creatives: 4, videos: 2, emailer: 1, captions: 1 },
    creatives: [
      "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0085.jpg",
      "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0099.jpg",
      "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0234.jpg",
      "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0286.jpg",
    ],
    videos: [
      "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0333.jpg",
      "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0486.jpg",
    ],
    emailer: [
      "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0837.jpg",
    ],
    captions: [
      "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0917.jpg",
    ],
    "e-flyer": [],
  },
};

export const useProjectAssets = ({ projectId } = {}) => {
  return useQuery({
    queryKey: ["projectAssets", projectId],
    queryFn: () =>
      Promise.resolve(DUMMY_ASSETS[projectId] ?? DUMMY_ASSETS.default),
    enabled: !!projectId,
    staleTime: 60 * 1000,
  });
};
