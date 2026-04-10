import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, u as useNavigate, b as useSearch, r as reactExports, B as Button, X, S as Skeleton, L as Link, M as MapPin } from "./index-7KMUjX8m.js";
import { B as Badge, m as motion } from "./proxy-OINZkfJq.js";
import { u as useProfiles } from "./useProfiles-CqjndYiV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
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
  "Quetta"
];
const COMMUNITIES = [
  "Brahmin",
  "Khatri",
  "Jain",
  "Patel",
  "Nair",
  "Sunni",
  "Catholic",
  "Agarwal"
];
const AGE_RANGES = [
  { label: "22–25", min: 22, max: 25 },
  { label: "26–30", min: 26, max: 30 },
  { label: "31–35", min: 31, max: 35 },
  { label: "36–40", min: 36, max: 40 },
  { label: "40+", min: 40, max: 99 }
];
function FilterChip({
  label,
  active,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      className: `px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 whitespace-nowrap
        ${active ? "bg-primary text-primary-foreground border-primary shadow-warm" : "bg-card text-foreground border-border hover:border-primary/50 hover:text-primary"}`,
      children: label
    }
  );
}
function ProfileCard({ profile, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.05, duration: 0.35 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/profiles/$profileId",
          params: { profileId: profile.id },
          className: "group block bg-card rounded-xl overflow-hidden shadow-warm hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border border-border",
          "data-ocid": `profile-card-${profile.id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-[3/4] overflow-hidden relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: profile.photoUrl,
                  alt: profile.name,
                  className: "w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "absolute top-3 right-3 bg-card/90 text-foreground border-border text-xs", children: profile.gender })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground text-lg leading-tight", children: [
                profile.name,
                ", ",
                profile.age
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: profile.profession }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground mt-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: profile.location })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 mt-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs px-2 py-0.5", children: profile.religion }),
                profile.community && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs px-2 py-0.5", children: profile.community })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed", children: profile.bio }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  className: "w-full mt-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full text-xs font-medium",
                  "data-ocid": `view-profile-${profile.id}`,
                  children: "View Full Profile"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function ProfileSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl overflow-hidden border border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[3/4] w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full mt-3" })
    ] })
  ] });
}
function ProfilesPage() {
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
  const [showFilters, setShowFilters] = reactExports.useState(true);
  function setSearch(updater) {
    const next = updater(search);
    navigate({
      search: (prev) => ({
        ...prev,
        ...next,
        // Remove undefined keys so URL stays clean
        gender: next.gender || void 0,
        religion: next.religion || void 0,
        location: next.location || void 0,
        community: next.community || void 0,
        minAge: next.minAge || void 0,
        maxAge: next.maxAge || void 0,
        q: next.q || void 0
      })
    });
  }
  const filtered = reactExports.useMemo(() => {
    if (!profiles) return [];
    let result = profiles;
    if (q.trim()) {
      const lq = q.toLowerCase();
      result = result.filter(
        (p) => {
          var _a;
          return p.name.toLowerCase().includes(lq) || p.location.toLowerCase().includes(lq) || ((_a = p.profession) == null ? void 0 : _a.toLowerCase().includes(lq));
        }
      );
    }
    if (gender) result = result.filter((p) => p.gender === gender);
    if (religion) result = result.filter((p) => p.religion === religion);
    if (location)
      result = result.filter(
        (p) => p.location.toLowerCase().includes(location.toLowerCase())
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
    minAge
  ].filter(Boolean).length;
  function toggleGender(g) {
    setSearch((f) => ({ ...f, gender: f.gender === g ? void 0 : g }));
  }
  function toggleReligion(r) {
    setSearch((f) => ({ ...f, religion: f.religion === r ? void 0 : r }));
  }
  function toggleLocation(l) {
    setSearch((f) => ({ ...f, location: f.location === l ? void 0 : l }));
  }
  function toggleCommunity(c) {
    setSearch((f) => ({ ...f, community: f.community === c ? void 0 : c }));
  }
  function toggleAgeRange(min, max) {
    const isActive = minAge === min && maxAge === max;
    setSearch((f) => ({
      ...f,
      minAge: isActive ? void 0 : min,
      maxAge: isActive ? void 0 : max
    }));
  }
  function clearFilters() {
    navigate({
      search: () => ({
        gender: void 0,
        religion: void 0,
        location: void 0,
        community: void 0,
        minAge: void 0,
        maxAge: void 0,
        q: void 0
      })
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border py-8 px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground mb-1", children: "Browse Profiles" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: isLoading ? "Loading profiles..." : `${filtered.length} profiles found` })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mb-6", "data-ocid": "profiles-search-bar", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Search by name, city, profession…",
              value: q,
              onChange: (e) => setSearch((f) => ({ ...f, q: e.target.value || void 0 })),
              className: "pl-9 rounded-full border-border bg-card",
              "data-ocid": "profiles-search-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => setShowFilters(!showFilters),
            className: `rounded-full border-border flex items-center gap-2 ${showFilters ? "bg-primary/10 border-primary/40 text-primary" : ""}`,
            "data-ocid": "profiles-filter-toggle",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4" }),
              "Filters",
              activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary text-primary-foreground text-xs rounded-full h-5 min-w-5 flex items-center justify-center px-1.5", children: activeFilterCount })
            ]
          }
        ),
        activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "ghost",
            onClick: clearFilters,
            className: "rounded-full text-muted-foreground hover:text-foreground",
            "data-ocid": "profiles-clear-filters",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 mr-1" }),
              " Clear"
            ]
          }
        )
      ] }),
      showFilters && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: -8 },
          animate: { opacity: 1, y: 0 },
          className: "bg-card border border-border rounded-xl p-5 mb-7 shadow-warm",
          "data-ocid": "profiles-filters-panel",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5", children: "Gender" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: GENDERS.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterChip,
                {
                  label: g,
                  active: gender === g,
                  onClick: () => toggleGender(g)
                },
                g
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5", children: "Age Range" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: AGE_RANGES.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterChip,
                {
                  label: r.label,
                  active: minAge === r.min && maxAge === r.max,
                  onClick: () => toggleAgeRange(r.min, r.max)
                },
                r.label
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5", children: "Religion" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: RELIGIONS.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterChip,
                {
                  label: r,
                  active: religion === r,
                  onClick: () => toggleReligion(r)
                },
                r
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5", children: "City" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: LOCATIONS.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterChip,
                {
                  label: l,
                  active: location === l,
                  onClick: () => toggleLocation(l)
                },
                l
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5", children: "Community" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: COMMUNITIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterChip,
                {
                  label: c,
                  active: community === c,
                  onClick: () => toggleCommunity(c)
                },
                c
              )) })
            ] })
          ] })
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6", children: Array.from({ length: 8 }, (_, i) => i).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileSkeleton, {}, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20", "data-ocid": "profiles-empty-state", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: "💝" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground mb-2", children: "No profiles match your filters" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Try adjusting your search criteria to find more matches." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            onClick: clearFilters,
            className: "bg-primary text-primary-foreground hover:bg-primary/90 rounded-full",
            "data-ocid": "profiles-reset-filters",
            children: "Reset All Filters"
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6", children: filtered.map((profile, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileCard, { profile, index: i }, profile.id)) })
    ] })
  ] });
}
export {
  ProfilesPage
};
