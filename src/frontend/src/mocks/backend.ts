import type { backendInterface } from "../backend";

const sampleProfiles = [
  {
    id: BigInt(1),
    name: "Priya Sharma",
    age: BigInt(27),
    bio: "A kind-hearted teacher who loves music, cooking, and long evening walks. Looking for a caring life partner.",
    photoUrl: "https://api.dicebear.com/7.x/personas/svg?seed=priya",
    gender: "Female",
    religion: "Hindu",
    location: "Mumbai",
  },
  {
    id: BigInt(2),
    name: "Rahul Verma",
    age: BigInt(30),
    bio: "Software engineer with a passion for travel and photography. Family-oriented and looking for a serious relationship.",
    photoUrl: "https://api.dicebear.com/7.x/personas/svg?seed=rahul",
    gender: "Male",
    religion: "Hindu",
    location: "Delhi",
  },
  {
    id: BigInt(3),
    name: "Aisha Khan",
    age: BigInt(25),
    bio: "Aspiring doctor with a love for books, art, and community service. Values family traditions deeply.",
    photoUrl: "https://api.dicebear.com/7.x/personas/svg?seed=aisha",
    gender: "Female",
    religion: "Muslim",
    location: "Hyderabad",
  },
  {
    id: BigInt(4),
    name: "Arjun Patel",
    age: BigInt(32),
    bio: "Business owner who enjoys cricket, hiking, and volunteering. Looking for a supportive partner to build a future together.",
    photoUrl: "https://api.dicebear.com/7.x/personas/svg?seed=arjun",
    gender: "Male",
    religion: "Hindu",
    location: "Ahmedabad",
  },
  {
    id: BigInt(5),
    name: "Simran Kaur",
    age: BigInt(28),
    bio: "Fashion designer with a creative spirit. Loves art, yoga, and weekend getaways. Family values are important to her.",
    photoUrl: "https://api.dicebear.com/7.x/personas/svg?seed=simran",
    gender: "Female",
    religion: "Sikh",
    location: "Chandigarh",
  },
  {
    id: BigInt(6),
    name: "David Mathew",
    age: BigInt(29),
    bio: "Civil engineer with a warm personality. Enjoys playing guitar, cooking for family, and community involvement.",
    photoUrl: "https://api.dicebear.com/7.x/personas/svg?seed=david",
    gender: "Male",
    religion: "Christian",
    location: "Bangalore",
  },
];

export const mockBackend: backendInterface = {
  getProfiles: async () => sampleProfiles,

  filterProfiles: async (gender, minAge, maxAge, religion, location) => {
    return sampleProfiles.filter((p) => {
      if (gender && p.gender !== gender) return false;
      if (minAge !== null && p.age < minAge) return false;
      if (maxAge !== null && p.age > maxAge) return false;
      if (religion && p.religion !== religion) return false;
      if (location && p.location !== location) return false;
      return true;
    });
  },

  getProfile: async (id) => {
    return sampleProfiles.find((p) => p.id === id) ?? null;
  },
};
