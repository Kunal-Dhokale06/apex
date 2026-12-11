export interface FacilityItem {
  id: string;
  label: string;
  sublabel: string;
  iconName:
    | "dumbbell"
    | "users"
    | "heartPulse"
    | "sparkles"
    | "shieldCheck"
    | "clock";
}

export interface TrainingProgram {
  id: string;
  title: string;
  shortDescription: string;
  image: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  price: number;
  recommended?: boolean;
  benefits: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  tag: string;
  quote: string;
}

export const CLUB_INFO = {
  brandName: "APEX",
  brandSub: "FITNESS CLUB",
  address: "2nd Floor, Skyline Plaza, Link Road, Bandra West, Mumbai 400050",
  phoneDisplay: "+91 98204 55190",
  phoneHref: "tel:+919820455190",
  whatsappNumber: "919820455190",
  whatsappMessage:
    "Hi APEX Fitness Club, I'd like to enquire about membership plans and a free trial.",
  hours: "Mon–Sat: 5:30 AM – 10:30 PM · Sun: 7:00 AM – 8:00 PM",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Bandra+West+Mumbai+400050",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Bandra+West,Mumbai,400050&output=embed",
};

export const FACILITIES: FacilityItem[] = [
  {
    id: "gear",
    label: "Modern Equipment",
    sublabel: "Imported machines & racks",
    iconName: "dumbbell",
  },
  {
    id: "trainers",
    label: "Certified Trainers",
    sublabel: "Floor guidance every day",
    iconName: "users",
  },
  {
    id: "cardio",
    label: "Cardio Zone",
    sublabel: "Treadmills, bikes & rowers",
    iconName: "heartPulse",
  },
  {
    id: "hygiene",
    label: "Clean & Hygienic",
    sublabel: "Sanitized floor & showers",
    iconName: "sparkles",
  },
  {
    id: "beginners",
    label: "Beginner Friendly",
    sublabel: "Step-by-step starter charts",
    iconName: "shieldCheck",
  },
  {
    id: "hours",
    label: "Flexible Timings",
    sublabel: "Open 5:30 AM – 10:30 PM",
    iconName: "clock",
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "muscle-building",
    title: "Muscle Building",
    shortDescription:
      "Structured hypertrophy routines to build lean muscle and strength.",
    image: "/images/extra-muscle.jpg",
  },
  {
    id: "weight-loss",
    title: "Weight Loss",
    shortDescription:
      "Fat-burning training paired with practical everyday meal habits.",
    image: "/images/program-weightloss.jpg",
  },
  {
    id: "personal-training",
    title: "Personal Training",
    shortDescription:
      "Dedicated 1-on-1 coaching tailored to your pace and fitness goals.",
    image: "/images/extra-coaching.jpg",
  },
  {
    id: "strength-functional",
    title: "Strength & Cardio",
    shortDescription:
      "Build power, core stability, and daily stamina on one complete floor.",
    image: "/images/program-strength.jpg",
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "monthly",
    name: "Monthly",
    duration: "1 Month",
    price: 2499,
    benefits: [
      "Full strength & cardio access",
      "Day-1 beginner floor orientation",
      "Clean locker & shower access",
    ],
  },
  {
    id: "quarterly",
    name: "Quarterly",
    duration: "3 Months",
    price: 5999,
    recommended: true,
    benefits: [
      "All-day gym & group batch access",
      "Custom Indian diet & workout chart",
      "2 personal training guidance sessions",
      "Monthly body progress check",
    ],
  },
  {
    id: "half-yearly",
    name: "Half-Yearly",
    duration: "6 Months",
    price: 9999,
    benefits: [
      "6 months unlimited all-zone access",
      "4 personal training sessions included",
      "Updated workout chart every 6 weeks",
      "Unlimited steam room access",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rev-1",
    name: "Ananya Deshmukh",
    tag: "Quarterly Member",
    quote:
      "Started as a complete beginner—trainers guided every exercise patiently, and the space is always clean and welcoming.",
  },
  {
    id: "rev-2",
    name: "Vikram Nair",
    tag: "Half-Yearly Member",
    quote:
      "The 6:30 AM batch fits seamlessly before work. Top machines, zero waiting, and honest coaching that actually gets results.",
  },
  {
    id: "rev-3",
    name: "Pooja Malhotra",
    tag: "Personal Training",
    quote:
      "Lost 9 kg in four months without crash dieting. Best decision I made for my energy and daily fitness.",
  },
];
