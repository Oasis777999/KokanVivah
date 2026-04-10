export interface Profile {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | string;
  religion: string;
  location: string;
  bio: string;
  photoUrl: string;
  profession?: string;
  education?: string;
  community?: string;
}

export interface FilterState {
  gender?: string;
  minAge?: number;
  maxAge?: number;
  religion?: string;
  location?: string;
  community?: string;
}

export interface ProfileSearch {
  gender: string | undefined;
  religion: string | undefined;
  location: string | undefined;
  community: string | undefined;
  minAge: number | undefined;
  maxAge: number | undefined;
  q: string | undefined;
}

export const EMPTY_PROFILE_SEARCH: ProfileSearch = {
  gender: undefined,
  religion: undefined,
  location: undefined,
  community: undefined,
  minAge: undefined,
  maxAge: undefined,
  q: undefined,
};

export const SAMPLE_PROFILES: Profile[] = [
  {
    id: "1",
    name: "Anjali Sharma",
    age: 28,
    gender: "Female",
    religion: "Hindu",
    location: "New Delhi, India",
    profession: "Software Engineer",
    education: "B.Tech, IIT Delhi",
    community: "Brahmin",
    bio: "A warm-hearted professional who loves classical dance, cooking, and weekend hikes. Looking for a life partner who values family traditions while embracing modern life.",
    photoUrl: "/assets/generated/profile-anjali.dim_400x500.jpg",
  },
  {
    id: "2",
    name: "Rahul Mehta",
    age: 31,
    gender: "Male",
    religion: "Hindu",
    location: "Mumbai, India",
    profession: "Chartered Accountant",
    education: "CA, Mumbai University",
    community: "Jain",
    bio: "Grounded and family-oriented, I balance a busy professional life with weekend treks and volunteering. Seeking a partner with shared values of integrity and warmth.",
    photoUrl: "/assets/generated/profile-rahul.dim_400x500.jpg",
  },
  {
    id: "3",
    name: "Priya Singh",
    age: 26,
    gender: "Female",
    religion: "Hindu",
    location: "Bangalore, India",
    profession: "Product Designer",
    education: "B.Des, NID Ahmedabad",
    community: "Khatri",
    bio: "Creative soul and design enthusiast who finds joy in art, travel, and meaningful conversations. Looking for someone who appreciates both spontaneity and stability.",
    photoUrl: "/assets/generated/profile-priya.dim_400x500.jpg",
  },
  {
    id: "4",
    name: "Vikram Patel",
    age: 29,
    gender: "Male",
    religion: "Hindu",
    location: "Ahmedabad, India",
    profession: "Entrepreneur",
    education: "MBA, IIM Ahmedabad",
    community: "Patel",
    bio: "Building my startup while staying rooted in family values. I enjoy cricket, street food adventures, and deep conversations. Looking for a thoughtful life partner.",
    photoUrl: "/assets/generated/profile-vikram.dim_400x500.jpg",
  },
  {
    id: "5",
    name: "Sarah Khan",
    age: 27,
    gender: "Female",
    religion: "Muslim",
    location: "Hyderabad, India",
    profession: "Physician",
    education: "MBBS, Osmania Medical College",
    community: "Sunni",
    bio: "Dedicated doctor with a passion for healing and community service. I cherish family gatherings, Urdu poetry, and quiet evenings. Seeking a compassionate partner.",
    photoUrl: "/assets/generated/profile-sarah.dim_400x500.jpg",
  },
  {
    id: "6",
    name: "Arjun Nair",
    age: 32,
    gender: "Male",
    religion: "Hindu",
    location: "Chennai, India",
    profession: "Civil Engineer",
    education: "M.Tech, Anna University",
    community: "Nair",
    bio: "Passionate about building things that last — in work and in life. I love Carnatic music, long drives, and family festivals. Looking for a kind and ambitious partner.",
    photoUrl: "/assets/generated/profile-arjun.dim_400x500.jpg",
  },
  {
    id: "7",
    name: "Meera Iyer",
    age: 25,
    gender: "Female",
    religion: "Hindu",
    location: "Pune, India",
    profession: "Data Scientist",
    education: "M.Sc Statistics, Pune University",
    community: "Brahmin",
    bio: "Numbers fascinate me but so does nature. I balance analytical work with yoga, painting, and cooking authentic South Indian cuisine. Looking for warmth and adventure.",
    photoUrl: "/assets/generated/profile-meera.dim_400x500.jpg",
  },
  {
    id: "8",
    name: "Kabir Siddiqui",
    age: 30,
    gender: "Male",
    religion: "Muslim",
    location: "Lucknow, India",
    profession: "Architect",
    education: "B.Arch, SPA Delhi",
    community: "Sunni",
    bio: "An architect by profession and a poet at heart. Passionate about heritage, Urdu literature, and travelling to lesser-known destinations. Seeking a thoughtful companion.",
    photoUrl: "/assets/generated/profile-kabir.dim_400x500.jpg",
  },
  {
    id: "9",
    name: "Fatima Zahra",
    age: 27,
    gender: "Female",
    religion: "Muslim",
    location: "Lahore, Pakistan",
    profession: "Lawyer",
    education: "LLB, University of Punjab",
    community: "Sunni",
    bio: "A passionate advocate for justice with a love for Lahori culture, Urdu poetry, and family get-togethers. Seeking a principled, caring partner to build a life with.",
    photoUrl: "/assets/generated/profile-fatima.dim_400x500.jpg",
  },
  {
    id: "10",
    name: "Rohan Kapoor",
    age: 33,
    gender: "Male",
    religion: "Sikh",
    location: "Islamabad, Pakistan",
    profession: "Investment Banker",
    education: "MBA, LUMS",
    community: "Khatri",
    bio: "Finance professional who values integrity and family deeply. I enjoy Punjabi music, community service, and mountain retreats. Looking for a grounded, ambitious partner.",
    photoUrl: "/assets/generated/profile-rohan.dim_400x500.jpg",
  },
  {
    id: "11",
    name: "Amina Hassan",
    age: 24,
    gender: "Female",
    religion: "Muslim",
    location: "Karachi, Pakistan",
    profession: "Graphic Designer",
    education: "BFA, Indus Valley School",
    community: "Sunni",
    bio: "Visual storyteller who blends traditional motifs with modern aesthetics. I love the Karachi sea breeze, calligraphy, and hosting family dinners. Looking for my forever.",
    photoUrl: "/assets/generated/profile-amina.dim_400x500.jpg",
  },
  {
    id: "12",
    name: "Dev Batra",
    age: 29,
    gender: "Male",
    religion: "Hindu",
    location: "Peshawar, Pakistan",
    profession: "Pharmacist",
    education: "Pharm.D, KMU",
    community: "Khatri",
    bio: "Dedicated healthcare professional with a calm demeanor and big family values. I enjoy hiking in northern Pakistan, Bollywood classics, and cooking for loved ones.",
    photoUrl: "/assets/generated/profile-dev.dim_400x500.jpg",
  },
  {
    id: "13",
    name: "Grace Masih",
    age: 26,
    gender: "Female",
    religion: "Christian",
    location: "Quetta, Pakistan",
    profession: "School Teacher",
    education: "B.Ed, University of Balochistan",
    community: "Catholic",
    bio: "Educator and lifelong learner who believes in kindness and community. I enjoy choir singing, gardening, and reading historical fiction. Seeking a devoted, gentle partner.",
    photoUrl: "/assets/generated/profile-grace.dim_400x500.jpg",
  },
];
