import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useProfiles } from "@/hooks/useProfiles";
import type { Profile } from "@/types/profile";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

const GENDERS = ["Male", "Female"];
const RELIGIONS = ["Hindu", "Muslim", "Sikh", "Christian", "Jain", "Buddhist"];
const LOCATIONS = [
  "New Delhi",
  "Mumbai",
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Ahmedabad",
  "Lucknow",
  "Lahore",
  "Karachi",
  "Islamabad",
  "Peshawar",
  "Quetta",
];
const COMMUNITIES = [
  "Brahmin",
  "Khatri",
  "Jain",
  "Patel",
  "Nair",
  "Sunni",
  "Catholic",
  "Agarwal",
];
const AGE_RANGES = [
  { label: "22–25", min: 22, max: 25 },
  { label: "26–30", min: 26, max: 30 },
  { label: "31–35", min: 31, max: 35 },
  { label: "36–40", min: 36, max: 40 },
  { label: "40+", min: 40, max: 99 },
];

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 whitespace-nowrap
        ${
          active
            ? "bg-primary text-primary-foreground border-primary shadow-warm"
            : "bg-card text-foreground border-border hover:border-primary/50 hover:text-primary"
        }`}
    >
      {label}
    </button>
  );
}

function ProfileCard({ profile, index }: { profile: Profile; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
    >
      <Link
        to="/profiles/$profileId"
        params={{ profileId: profile.id }}
        className="group block bg-card rounded-xl overflow-hidden shadow-warm hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border border-border"
        data-ocid={`profile-card-${profile.id}`}
      >
        <div className="aspect-[3/4] overflow-hidden relative">
          <img
            src={profile.photoUrl}
            alt={profile.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent" />
          <Badge className="absolute top-3 right-3 bg-card/90 text-foreground border-border text-xs">
            {profile.gender}
          </Badge>
        </div>
        <div className="p-4">
          <h3 className="font-display font-semibold text-foreground text-lg leading-tight">
            {profile.name}, {profile.age}
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            {profile.profession}
          </p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1.5">
            <MapPin className="w-3 h-3 shrink-0" />
            <span className="truncate">{profile.location}</span>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            <Badge variant="secondary" className="text-xs px-2 py-0.5">
              {profile.religion}
            </Badge>
            {profile.community && (
              <Badge variant="secondary" className="text-xs px-2 py-0.5">
                {profile.community}
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
            {profile.bio}
          </p>
          <Button
            size="sm"
            className="w-full mt-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full text-xs font-medium"
            data-ocid={`view-profile-${profile.id}`}
          >
            View Full Profile
          </Button>
        </div>
      </Link>
    </motion.div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="bg-card rounded-xl overflow-hidden border border-border">
      <Skeleton className="aspect-[3/4] w-full" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-8 w-full mt-3" />
      </div>
    </div>
  );
}

export function ProfilesPage() {
  const { data: profiles, isLoading } = useProfiles();
  const navigate = useNavigate({ from: "/profiles" });
  const search = useSearch({ from: "/profiles" });

  const gender = search.gender;
  const religion = search.religion;
  const location = search.location;
  const community = search.community;
  const minAge = search.minAge;
  const maxAge = search.maxAge;
  const q = search.q ?? "";

  const [showFilters, setShowFilters] = useState(true);

  function setSearch(updater: (prev: typeof search) => typeof search) {
    const next = updater(search);
    navigate({
      search: (prev) => ({
        ...prev,
        ...next,
        // Remove undefined keys so URL stays clean
        gender: next.gender || undefined,
        religion: next.religion || undefined,
        location: next.location || undefined,
        community: next.community || undefined,
        minAge: next.minAge || undefined,
        maxAge: next.maxAge || undefined,
        q: next.q || undefined,
      }),
    });
  }

  const filtered = useMemo(() => {
    if (!profiles) return [];
    let result = profiles;

    if (q.trim()) {
      const lq = q.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(lq) ||
          p.location.toLowerCase().includes(lq) ||
          p.profession?.toLowerCase().includes(lq),
      );
    }
    if (gender) result = result.filter((p) => p.gender === gender);
    if (religion) result = result.filter((p) => p.religion === religion);
    if (location)
      result = result.filter((p) =>
        p.location.toLowerCase().includes(location.toLowerCase()),
      );
    if (community) result = result.filter((p) => p.community === community);
    if (minAge) result = result.filter((p) => p.age >= minAge);
    if (maxAge) result = result.filter((p) => p.age <= maxAge);

    return result;
  }, [profiles, gender, religion, location, community, minAge, maxAge, q]);

  const activeFilterCount = [
    gender,
    religion,
    location,
    community,
    minAge,
  ].filter(Boolean).length;

  function toggleGender(g: string) {
    setSearch((f) => ({ ...f, gender: f.gender === g ? undefined : g }));
  }
  function toggleReligion(r: string) {
    setSearch((f) => ({ ...f, religion: f.religion === r ? undefined : r }));
  }
  function toggleLocation(l: string) {
    setSearch((f) => ({ ...f, location: f.location === l ? undefined : l }));
  }
  function toggleCommunity(c: string) {
    setSearch((f) => ({ ...f, community: f.community === c ? undefined : c }));
  }
  function toggleAgeRange(min: number, max: number) {
    const isActive = minAge === min && maxAge === max;
    setSearch((f) => ({
      ...f,
      minAge: isActive ? undefined : min,
      maxAge: isActive ? undefined : max,
    }));
  }
  function clearFilters() {
    navigate({
      search: () => ({
        gender: undefined,
        religion: undefined,
        location: undefined,
        community: undefined,
        minAge: undefined,
        maxAge: undefined,
        q: undefined,
      }),
    });
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Page Header */}
      <div className="bg-card border-b border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-3xl font-bold text-foreground mb-1">
            Browse Profiles
          </h1>
          <p className="text-muted-foreground text-sm">
            {isLoading
              ? "Loading profiles..."
              : `${filtered.length} profiles found`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search + Filter Toggle */}
        <div className="flex gap-3 mb-6" data-ocid="profiles-search-bar">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, city, profession…"
              value={q}
              onChange={(e) =>
                setSearch((f) => ({ ...f, q: e.target.value || undefined }))
              }
              className="pl-9 rounded-full border-border bg-card"
              data-ocid="profiles-search-input"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className={`rounded-full border-border flex items-center gap-2 ${showFilters ? "bg-primary/10 border-primary/40 text-primary" : ""}`}
            data-ocid="profiles-filter-toggle"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {activeFilterCount > 0 && (
              <Badge className="bg-primary text-primary-foreground text-xs rounded-full h-5 min-w-5 flex items-center justify-center px-1.5">
                {activeFilterCount}
              </Badge>
            )}
          </Button>
          {activeFilterCount > 0 && (
            <Button
              type="button"
              variant="ghost"
              onClick={clearFilters}
              className="rounded-full text-muted-foreground hover:text-foreground"
              data-ocid="profiles-clear-filters"
            >
              <X className="w-4 h-4 mr-1" /> Clear
            </Button>
          )}
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-xl p-5 mb-7 shadow-warm"
            data-ocid="profiles-filters-panel"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {/* Gender */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
                  Gender
                </p>
                <div className="flex flex-wrap gap-2">
                  {GENDERS.map((g) => (
                    <FilterChip
                      key={g}
                      label={g}
                      active={gender === g}
                      onClick={() => toggleGender(g)}
                    />
                  ))}
                </div>
              </div>
              {/* Age Range */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
                  Age Range
                </p>
                <div className="flex flex-wrap gap-2">
                  {AGE_RANGES.map((r) => (
                    <FilterChip
                      key={r.label}
                      label={r.label}
                      active={minAge === r.min && maxAge === r.max}
                      onClick={() => toggleAgeRange(r.min, r.max)}
                    />
                  ))}
                </div>
              </div>
              {/* Religion */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
                  Religion
                </p>
                <div className="flex flex-wrap gap-2">
                  {RELIGIONS.map((r) => (
                    <FilterChip
                      key={r}
                      label={r}
                      active={religion === r}
                      onClick={() => toggleReligion(r)}
                    />
                  ))}
                </div>
              </div>
              {/* Location */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
                  City
                </p>
                <div className="flex flex-wrap gap-2">
                  {LOCATIONS.map((l) => (
                    <FilterChip
                      key={l}
                      label={l}
                      active={location === l}
                      onClick={() => toggleLocation(l)}
                    />
                  ))}
                </div>
              </div>
              {/* Community */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
                  Community
                </p>
                <div className="flex flex-wrap gap-2">
                  {COMMUNITIES.map((c) => (
                    <FilterChip
                      key={c}
                      label={c}
                      active={community === c}
                      onClick={() => toggleCommunity(c)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Profiles Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }, (_, i) => i).map((i) => (
              <ProfileSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20" data-ocid="profiles-empty-state">
            <div className="text-5xl mb-4">💝</div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
              No profiles match your filters
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Try adjusting your search criteria to find more matches.
            </p>
            <Button
              type="button"
              onClick={clearFilters}
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full"
              data-ocid="profiles-reset-filters"
            >
              Reset All Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((profile, i) => (
              <ProfileCard key={profile.id} profile={profile} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
