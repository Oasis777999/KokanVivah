import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useProfiles } from "@/hooks/useProfiles";
import { EMPTY_PROFILE_SEARCH, type Profile } from "@/types/profile";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Shield, Star, Users } from "lucide-react";
import { motion } from "motion/react";

const FEATURES = [
  {
    icon: Shield,
    title: "Verified Profiles",
    desc: "Every profile is personally reviewed and verified by our team.",
  },
  {
    icon: Heart,
    title: "Curated Matches",
    desc: "Intelligent matching based on values, lifestyle, and compatibility.",
  },
  {
    icon: Users,
    title: "Trusted Community",
    desc: "Over 50,000 families have found their perfect match with us.",
  },
  {
    icon: Star,
    title: "Premium Experience",
    desc: "Dedicated relationship managers guide you through every step.",
  },
];

const STATS = [
  { value: "50,000+", label: "Happy Couples" },
  { value: "200K+", label: "Active Profiles" },
  { value: "15 yrs", label: "of Trust" },
  { value: "98%", label: "Satisfaction Rate" },
];

function ProfileCard({ profile, index }: { profile: Profile; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Link
        to="/profiles/$profileId"
        params={{ profileId: profile.id }}
        className="group block bg-card rounded-xl overflow-hidden shadow-warm hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
        data-ocid={`home-profile-card-${profile.id}`}
      >
        <div className="aspect-[3/4] overflow-hidden">
          <img
            src={profile.photoUrl}
            alt={profile.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-4">
          <h3 className="font-display font-semibold text-foreground text-lg leading-tight">
            {profile.name}, {profile.age}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {profile.profession} · {profile.religion}
          </p>
          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
            <span>📍</span> {profile.location}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

export function HomePage() {
  const { data: profiles } = useProfiles();
  const featured = profiles?.slice(0, 3) ?? [];

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[calc(100vh-5rem)] flex items-center bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 via-background to-background pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="bg-accent/15 text-accent border-accent/30 mb-5 font-medium">
                India's Most Trusted Matrimonial Service
              </Badge>
              <h1 className="font-display text-5xl md:text-6xl xl:text-7xl font-bold text-foreground leading-[1.1] mb-6">
                Find Your <span className="text-primary italic">Lifelong</span>{" "}
                Companion
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
                Connecting genuine hearts with a curated, trustworthy approach.
                Over 200,000 verified profiles from across India and the world.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-elevated rounded-full px-8 font-semibold text-base"
                  data-ocid="hero-cta-start"
                >
                  <Link to="/profiles" search={EMPTY_PROFILE_SEARCH}>
                    Start Your Journey <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary/40 text-primary hover:bg-primary/5 rounded-full px-8 font-semibold text-base"
                  data-ocid="hero-cta-about"
                >
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
              {/* Stats Row */}
              <div className="grid grid-cols-4 gap-4 mt-12 pt-8 border-t border-border/60">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <p className="font-display font-bold text-xl text-primary">
                      {s.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src="/assets/generated/hero-couple.dim_900x700.jpg"
                  alt="A happy couple found through Aethelred Matrimonials"
                  className="w-full h-[500px] lg:h-[600px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/40 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-card shadow-elevated rounded-xl p-4 border border-border">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[
                      "/assets/generated/profile-anjali.dim_400x500.jpg",
                      "/assets/generated/profile-rahul.dim_400x500.jpg",
                    ].map((src) => (
                      <img
                        key={src}
                        src={src}
                        alt=""
                        className="w-8 h-8 rounded-full object-cover border-2 border-card"
                      />
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      Matched today
                    </p>
                    <p className="text-xs text-muted-foreground">
                      +12 new couples
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted/30 py-16 lg:py-24 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Why Choose Aethelred?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We blend tradition with technology to create meaningful
              connections.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-warm border border-border hover:shadow-elevated transition-shadow duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Profiles */}
      <section className="bg-background py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                Featured Profiles
              </h2>
              <p className="text-muted-foreground">
                Hand-picked matches ready to meet you
              </p>
            </motion.div>
            <Button
              asChild
              variant="outline"
              className="hidden sm:flex border-primary/30 text-primary hover:bg-primary/5 rounded-full"
              data-ocid="home-view-all-profiles"
            >
              <Link to="/profiles" search={EMPTY_PROFILE_SEARCH}>
                View All <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((profile, i) => (
              <ProfileCard key={profile.id} profile={profile} index={i} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Button
              asChild
              variant="outline"
              className="border-primary/30 text-primary hover:bg-primary/5 rounded-full"
            >
              <Link to="/profiles" search={EMPTY_PROFILE_SEARCH}>
                View All Profiles
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Your Story Begins Here
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of families who have trusted us to find their perfect
            match.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-card text-foreground hover:bg-card/90 shadow-elevated rounded-full px-10 font-semibold text-base"
            data-ocid="home-bottom-cta"
          >
            <Link to="/profiles" search={EMPTY_PROFILE_SEARCH}>
              Browse Profiles Now
            </Link>
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
