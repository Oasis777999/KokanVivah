import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useProfile, useProfiles } from "@/hooks/useProfiles";
import { EMPTY_PROFILE_SEARCH, type Profile } from "@/types/profile";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Heart,
  MapPin,
  MessageCircle,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

function SimilarCard({ profile }: { profile: Profile }) {
  return (
    <Link
      to="/profiles/$profileId"
      params={{ profileId: profile.id }}
      className="group flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors duration-200"
      data-ocid={`similar-profile-${profile.id}`}
    >
      <img
        src={profile.photoUrl}
        alt={profile.name}
        className="w-12 h-12 rounded-full object-cover object-top border-2 border-border"
      />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
          {profile.name}, {profile.age}
        </p>
        <p className="text-xs text-muted-foreground truncate">
          {profile.location}
        </p>
      </div>
    </Link>
  );
}

export function ProfileDetailPage() {
  const { profileId } = useParams({ from: "/profiles/$profileId" });
  const { data: profile, isLoading } = useProfile(profileId);
  const { data: allProfiles } = useProfiles();

  const similar =
    allProfiles
      ?.filter((p) => p.id !== profileId && p.religion === profile?.religion)
      .slice(0, 4) ?? [];

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Skeleton className="h-6 w-32 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Skeleton className="aspect-[3/4] rounded-2xl lg:col-span-1" />
          <div className="lg:col-span-2 space-y-4">
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">💔</div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-3">
          Profile Not Found
        </h2>
        <p className="text-muted-foreground mb-6">
          This profile may have been removed or doesn't exist.
        </p>
        <Button
          asChild
          className="bg-primary text-primary-foreground rounded-full"
        >
          <Link to="/profiles" search={EMPTY_PROFILE_SEARCH}>
            Back to Profiles
          </Link>
        </Button>
      </div>
    );
  }

  const details = [
    { icon: Users, label: "Age", value: `${profile.age} years` },
    { icon: Heart, label: "Religion", value: profile.religion },
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: Briefcase, label: "Profession", value: profile.profession ?? "—" },
    { icon: BookOpen, label: "Education", value: profile.education ?? "—" },
    { icon: Users, label: "Community", value: profile.community ?? "—" },
  ];

  return (
    <div className="bg-background">
      {/* Back nav */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button
            asChild
            variant="ghost"
            className="text-muted-foreground hover:text-foreground -ml-2 rounded-full"
            data-ocid="profile-detail-back"
          >
            <Link to="/profiles" search={EMPTY_PROFILE_SEARCH}>
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Profiles
            </Link>
          </Button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24">
              <div className="rounded-2xl overflow-hidden shadow-elevated aspect-[3/4]">
                <img
                  src={profile.photoUrl}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* CTA card */}
              <div className="mt-5 bg-card rounded-xl p-5 shadow-warm border border-border text-center">
                <p className="text-sm text-muted-foreground mb-3">
                  Interested in connecting?
                </p>
                <Button
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full font-semibold mb-3"
                  data-ocid="profile-detail-send-interest"
                >
                  <Heart className="w-4 h-4 mr-2" /> Send Interest
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-primary/40 text-primary hover:bg-primary/5 rounded-full font-semibold"
                  data-ocid="profile-detail-message"
                >
                  <MessageCircle className="w-4 h-4 mr-2" /> Send Message
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <div className="flex items-start gap-3 flex-wrap mb-3">
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  {profile.name}
                </h1>
                <Badge className="bg-accent/15 text-accent border-accent/30 mt-2">
                  {profile.gender}
                </Badge>
              </div>
              <p className="text-muted-foreground text-base">
                {profile.profession} · {profile.age} years old
              </p>
              <div className="flex items-center gap-1.5 text-muted-foreground text-sm mt-1.5">
                <MapPin className="w-4 h-4 text-primary" />
                {profile.location}
              </div>
            </div>

            {/* About */}
            <div className="bg-card rounded-xl p-6 shadow-warm border border-border">
              <h2 className="font-display font-semibold text-foreground text-lg mb-3">
                About
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {profile.bio}
              </p>
            </div>

            {/* Key Details */}
            <div className="bg-card rounded-xl p-6 shadow-warm border border-border">
              <h2 className="font-display font-semibold text-foreground text-lg mb-4">
                Profile Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {details.map((d) => (
                  <div
                    key={d.label}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/40"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <d.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                        {d.label}
                      </p>
                      <p className="text-sm text-foreground font-semibold mt-0.5">
                        {d.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Similar Profiles */}
            {similar.length > 0 && (
              <div className="bg-card rounded-xl p-6 shadow-warm border border-border">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-semibold text-foreground text-lg">
                    Similar Profiles
                  </h2>
                  <Link
                    to="/profiles"
                    search={EMPTY_PROFILE_SEARCH}
                    className="text-sm text-primary hover:underline"
                    data-ocid="similar-view-all"
                  >
                    View all
                  </Link>
                </div>
                <div className="space-y-1">
                  {similar.map((p) => (
                    <SimilarCard key={p.id} profile={p} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
