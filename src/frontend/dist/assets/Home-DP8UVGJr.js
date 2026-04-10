import { c as createLucideIcon, j as jsxRuntimeExports, B as Button, L as Link, E as EMPTY_PROFILE_SEARCH, H as Heart } from "./index-7KMUjX8m.js";
import { m as motion, B as Badge } from "./proxy-OINZkfJq.js";
import { u as useProfiles } from "./useProfiles-CqjndYiV.js";
import { S as Shield, a as Star } from "./star-DfItmUZ0.js";
import { U as Users } from "./users-yUfwzufd.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode);
const FEATURES = [
  {
    icon: Shield,
    title: "Verified Profiles",
    desc: "Every profile is personally reviewed and verified by our team."
  },
  {
    icon: Heart,
    title: "Curated Matches",
    desc: "Intelligent matching based on values, lifestyle, and compatibility."
  },
  {
    icon: Users,
    title: "Trusted Community",
    desc: "Over 50,000 families have found their perfect match with us."
  },
  {
    icon: Star,
    title: "Premium Experience",
    desc: "Dedicated relationship managers guide you through every step."
  }
];
const STATS = [
  { value: "50,000+", label: "Happy Couples" },
  { value: "200K+", label: "Active Profiles" },
  { value: "15 yrs", label: "of Trust" },
  { value: "98%", label: "Satisfaction Rate" }
];
function ProfileCard({ profile, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { delay: index * 0.1, duration: 0.4 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/profiles/$profileId",
          params: { profileId: profile.id },
          className: "group block bg-card rounded-xl overflow-hidden shadow-warm hover:shadow-elevated transition-all duration-300 hover:-translate-y-1",
          "data-ocid": `home-profile-card-${profile.id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[3/4] overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: profile.photoUrl,
                alt: profile.name,
                className: "w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground text-lg leading-tight", children: [
                profile.name,
                ", ",
                profile.age
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
                profile.profession,
                " · ",
                profile.religion
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "📍" }),
                " ",
                profile.location
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function HomePage() {
  const { data: profiles } = useProfiles();
  const featured = (profiles == null ? void 0 : profiles.slice(0, 3)) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-[calc(100vh-5rem)] flex items-center bg-background overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-secondary/40 via-background to-background pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -30 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent/15 text-accent border-accent/30 mb-5 font-medium", children: "India's Most Trusted Matrimonial Service" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl md:text-6xl xl:text-7xl font-bold text-foreground leading-[1.1] mb-6", children: [
                "Find Your ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary italic", children: "Lifelong" }),
                " ",
                "Companion"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg", children: "Connecting genuine hearts with a curated, trustworthy approach. Over 200,000 verified profiles from across India and the world." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    size: "lg",
                    className: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-elevated rounded-full px-8 font-semibold text-base",
                    "data-ocid": "hero-cta-start",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/profiles", search: EMPTY_PROFILE_SEARCH, children: [
                      "Start Your Journey ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 w-4 h-4" })
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    size: "lg",
                    variant: "outline",
                    className: "border-primary/40 text-primary hover:bg-primary/5 rounded-full px-8 font-semibold text-base",
                    "data-ocid": "hero-cta-about",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", children: "Learn More" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-4 mt-12 pt-8 border-t border-border/60", children: STATS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-primary", children: s.value }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: s.label })
              ] }, s.label)) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 30 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.6, delay: 0.15 },
            className: "relative",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden shadow-elevated", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: "/assets/generated/hero-couple.dim_900x700.jpg",
                    alt: "A happy couple found through Aethelred Matrimonials",
                    className: "w-full h-[500px] lg:h-[600px] object-cover object-top"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card/40 to-transparent" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-4 -left-4 bg-card shadow-elevated rounded-xl p-4 border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex -space-x-2", children: [
                  "/assets/generated/profile-anjali.dim_400x500.jpg",
                  "/assets/generated/profile-rahul.dim_400x500.jpg"
                ].map((src) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src,
                    alt: "",
                    className: "w-8 h-8 rounded-full object-cover border-2 border-card"
                  },
                  src
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: "Matched today" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "+12 new couples" })
                ] })
              ] }) })
            ]
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-16 lg:py-24 border-y border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground mb-3", children: "Why Choose Aethelred?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "We blend tradition with technology to create meaningful connections." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: FEATURES.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 },
          className: "bg-card rounded-xl p-6 shadow-warm border border-border hover:shadow-elevated transition-shadow duration-300",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: f.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: f.desc })
          ]
        },
        f.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16 lg:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground mb-2", children: "Featured Profiles" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Hand-picked matches ready to meet you" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            asChild: true,
            variant: "outline",
            className: "hidden sm:flex border-primary/30 text-primary hover:bg-primary/5 rounded-full",
            "data-ocid": "home-view-all-profiles",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/profiles", search: EMPTY_PROFILE_SEARCH, children: [
              "View All ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-1 w-4 h-4" })
            ] })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: featured.map((profile, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileCard, { profile, index: i }, profile.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 text-center sm:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          asChild: true,
          variant: "outline",
          className: "border-primary/30 text-primary hover:bg-primary/5 rounded-full",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/profiles", search: EMPTY_PROFILE_SEARCH, children: "View All Profiles" })
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary py-16 lg:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        className: "max-w-4xl mx-auto px-4 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4", children: "Your Story Begins Here" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto", children: "Join thousands of families who have trusted us to find their perfect match." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              size: "lg",
              className: "bg-card text-foreground hover:bg-card/90 shadow-elevated rounded-full px-10 font-semibold text-base",
              "data-ocid": "home-bottom-cta",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/profiles", search: EMPTY_PROFILE_SEARCH, children: "Browse Profiles Now" })
            }
          )
        ]
      }
    ) })
  ] });
}
export {
  HomePage
};
