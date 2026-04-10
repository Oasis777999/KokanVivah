import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EMPTY_PROFILE_SEARCH } from "@/types/profile";
import { Link } from "@tanstack/react-router";
import { Award, CheckCircle2, Heart, Shield, Star, Users } from "lucide-react";
import { motion } from "motion/react";

const TEAM = [
  {
    name: "Priya Agarwal",
    role: "Founder & CEO",
    bio: "Passionate about creating meaningful connections. Former family counsellor with 20 years of experience.",
    photo: "/assets/generated/profile-priya.dim_400x500.jpg",
  },
  {
    name: "Rahul Sharma",
    role: "Head of Matchmaking",
    bio: "Relationship expert with a background in psychology and cultural studies. Has helped 5,000+ families.",
    photo: "/assets/generated/profile-rahul.dim_400x500.jpg",
  },
  {
    name: "Anjali Mehta",
    role: "Director of Operations",
    bio: "Ensures every member's journey is seamless and supported from first profile to final match.",
    photo: "/assets/generated/profile-anjali.dim_400x500.jpg",
  },
];

const VALUES = [
  {
    icon: Shield,
    title: "Trust First",
    desc: "Every interaction is built on honesty, transparency, and respect for your privacy.",
  },
  {
    icon: Heart,
    title: "Human Connection",
    desc: "Technology is our tool, but human judgment and warmth guide every match.",
  },
  {
    icon: Star,
    title: "Excellence",
    desc: "We hold ourselves to the highest standards so you can focus on what matters most.",
  },
  {
    icon: Users,
    title: "Community",
    desc: "We celebrate the diversity of cultures, religions, and traditions across South Asia and beyond.",
  },
];

const MILESTONES = [
  {
    year: "2010",
    event: "Founded in New Delhi with a vision for refined matchmaking",
  },
  {
    year: "2013",
    event:
      "Expanded to 10 major Indian cities with local relationship managers",
  },
  {
    year: "2016",
    event: "Reached 10,000 successful marriages — featured in Times of India",
  },
  {
    year: "2019",
    event: "Launched verified profile system and premium concierge matching",
  },
  {
    year: "2023",
    event: "50,000 happy couples and counting — now serving global diaspora",
  },
];

export function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-card border-b border-border py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="bg-accent/15 text-accent border-accent/30 mb-5">
              Our Story
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-5 leading-tight">
              Dedicated to Creating{" "}
              <span className="text-primary italic">Lifelong Bonds</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              Founded in 2010, Aethelred Matrimonials was born from a simple
              belief: that finding a life partner should be a dignified, joyful,
              and trustworthy experience. We blend the wisdom of tradition with
              the power of thoughtful technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-background py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Our Values
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              The principles that guide every match we make.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border shadow-warm text-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="bg-muted/30 border-y border-border py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Our Journey
            </h2>
            <p className="text-muted-foreground">
              Fifteen years of bringing families together.
            </p>
          </motion.div>
          <div className="space-y-6">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 bg-card rounded-xl p-5 shadow-warm border border-border"
              >
                <div className="shrink-0 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-display font-bold text-primary text-sm">
                    {m.year}
                  </span>
                </div>
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  <p className="text-foreground text-sm leading-relaxed">
                    {m.event}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-background py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Meet the Team
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Our dedicated team of relationship experts brings warmth,
              experience, and care to every match.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-card rounded-xl overflow-hidden shadow-warm border border-border text-center"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-foreground text-lg">
                    {member.name}
                  </h3>
                  <p className="text-primary text-sm font-medium mt-0.5 mb-2">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation */}
      <section className="bg-muted/30 border-y border-border py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Award className="w-10 h-10 text-primary shrink-0" />
              <div>
                <h3 className="font-display font-semibold text-foreground">
                  Award-Winning Service
                </h3>
                <p className="text-sm text-muted-foreground">
                  Best Matrimonial Platform · India Digital Awards 2023
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-warm rounded-full px-8 font-semibold"
                data-ocid="about-cta-profiles"
              >
                <Link to="/profiles" search={EMPTY_PROFILE_SEARCH}>
                  Browse Profiles
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
