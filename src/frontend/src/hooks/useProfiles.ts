import { SAMPLE_PROFILES } from "@/types/profile";
import type { FilterState, Profile } from "@/types/profile";
import { useQuery } from "@tanstack/react-query";

// Since backend.d.ts has empty interface, we use sample data
// When backend methods are available, swap with actor calls

export function useProfiles() {
  return useQuery<Profile[]>({
    queryKey: ["profiles"],
    queryFn: async () => {
      // Simulate realistic async load
      await new Promise((r) => setTimeout(r, 300));
      return SAMPLE_PROFILES;
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useProfile(id: string) {
  return useQuery<Profile | undefined>({
    queryKey: ["profile", id],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return SAMPLE_PROFILES.find((p) => p.id === id);
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
}

export function useFilteredProfiles(filters: FilterState) {
  return useQuery<Profile[]>({
    queryKey: ["profiles", "filtered", filters],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return SAMPLE_PROFILES.filter((p) => {
        if (filters.gender && p.gender !== filters.gender) return false;
        if (filters.minAge && p.age < filters.minAge) return false;
        if (filters.maxAge && p.age > filters.maxAge) return false;
        if (
          filters.religion &&
          p.religion.toLowerCase() !== filters.religion.toLowerCase()
        )
          return false;
        if (
          filters.location &&
          !p.location.toLowerCase().includes(filters.location.toLowerCase())
        )
          return false;
        if (
          filters.community &&
          p.community?.toLowerCase() !== filters.community.toLowerCase()
        )
          return false;
        return true;
      });
    },
    staleTime: 1000 * 60 * 2,
  });
}
