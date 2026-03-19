import { useQuery, useMutation } from "@tanstack/react-query";

// Types
export interface Course {
  id: string;
  title: string;
  category: "JEE" | "NEET" | "Foundation";
  duration: string;
  mode: string;
  description: string;
  features: string[];
}

export interface Faculty {
  id: string;
  name: string;
  subject: string;
  qualification: string;
  experience: string;
  imageUrl: string;
}

export interface Result {
  id: string;
  name: string;
  exam: string;
  year: string;
  rank: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  course: string;
  avatarUrl: string;
}

// Mock Data
const MOCK_COURSES: Course[] = [
  {
    id: "c1",
    title: "JEE Advanced Target Batch",
    category: "JEE",
    duration: "1 Year",
    mode: "Offline / Hybrid",
    description: "Intensive 1-year program for Class 12 passed students aiming for top IITs.",
    features: ["Daily Practice Problems", "Weekly Mock Tests", "Personalized Mentorship", "Doubt Solving Counters"]
  },
  {
    id: "c2",
    title: "NEET Supreme Two-Year",
    category: "NEET",
    duration: "2 Years",
    mode: "Offline",
    description: "Comprehensive 2-year program for Class 11 students targeting top medical colleges.",
    features: ["NCERT Focused Curriculum", "Bi-weekly All India Tests", "Expert Medical Faculty", "Revision Modules"]
  },
  {
    id: "c3",
    title: "Olympiad Foundation",
    category: "Foundation",
    duration: "1 Year",
    mode: "Online",
    description: "Build a strong analytical foundation for Class 8-10 students preparing for future competitive exams.",
    features: ["Mental Ability Focus", "Interactive Live Classes", "Parent-Teacher Meetings", "Concept Building"]
  },
  {
    id: "c4",
    title: "JEE Main Crash Course",
    category: "JEE",
    duration: "3 Months",
    mode: "Online / Offline",
    description: "High-octane revision course covering the entire JEE Main syllabus with extensive problem solving.",
    features: ["Quick Revision Notes", "15 Full Syllabus Tests", "Past Year Analysis", "Time Management Strategies"]
  },
  {
    id: "c5",
    title: "NEET Dropper Batch",
    category: "NEET",
    duration: "1 Year",
    mode: "Offline",
    description: "Specialized batch for repeaters with a focused approach to maximizing score improvements.",
    features: ["Customized Study Plan", "Rigorous Testing", "Stress Management Sessions", "Hostel Facility Available"]
  }
];

const MOCK_FACULTY: Faculty[] = [
  {
    id: "f1",
    name: "Dr. Arvind Sharma",
    subject: "Physics",
    qualification: "Ph.D. from IIT Delhi",
    experience: "15+ Years",
    imageUrl: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop"
  },
  {
    id: "f2",
    name: "Meera Reddy",
    subject: "Chemistry",
    qualification: "M.Tech, NIT Warangal",
    experience: "12+ Years",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
  },
  {
    id: "f3",
    name: "Vikram Singh",
    subject: "Mathematics",
    qualification: "B.Tech, IIT Bombay",
    experience: "18+ Years",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
  },
  {
    id: "f4",
    name: "Dr. Sneha Patel",
    subject: "Biology",
    qualification: "MBBS, AIIMS Delhi",
    experience: "10+ Years",
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
  }
];

const MOCK_RESULTS: Result[] = [
  {
    id: "r1",
    name: "Rohan Kumar",
    exam: "JEE Advanced",
    year: "2024",
    rank: "AIR 5",
    imageUrl: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&h=400&fit=crop"
  },
  {
    id: "r2",
    name: "Priya Desai",
    exam: "NEET UG",
    year: "2024",
    rank: "AIR 12",
    imageUrl: "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=400&h=400&fit=crop"
  },
  {
    id: "r3",
    name: "Amit Patel",
    exam: "JEE Main",
    year: "2024",
    rank: "AIR 45",
    imageUrl: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400&h=400&fit=crop"
  },
  {
    id: "r4",
    name: "Neha Gupta",
    exam: "NEET UG",
    year: "2023",
    rank: "AIR 8",
    imageUrl: "https://images.unsplash.com/photo-1586297135537-94bc9ba060aa?w=400&h=400&fit=crop"
  },
  {
    id: "r5",
    name: "Rahul Verma",
    exam: "JEE Advanced",
    year: "2023",
    rank: "AIR 21",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
  },
  {
    id: "r6",
    name: "Kavya Singh",
    exam: "NTSE Stage 2",
    year: "2024",
    rank: "State Rank 1",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop"
  }
];

const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Siddharth Jain",
    course: "JEE Target Batch",
    text: "The faculty at BrightPath genuinely care about your success. The rigorous testing and doubt-clearing sessions were instrumental in my AIR 45 in JEE Main.",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop"
  },
  {
    id: "t2",
    name: "Ananya Sharma",
    course: "NEET Supreme Two-Year",
    text: "I couldn't have asked for a better environment. The study material is incredibly structured and the teachers simplify the most complex topics.",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop"
  },
  {
    id: "t3",
    name: "Karan Mehta",
    course: "Foundation Program",
    text: "Joining the foundation program in 9th grade gave me the analytical edge I needed. It made my transition to JEE prep incredibly smooth.",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop"
  }
];

// Hooks
export function useCourses() {
  return useQuery({
    queryKey: ["courses"],
    queryFn: async () => {
      await new Promise(r => setTimeout(r, 400));
      return MOCK_COURSES;
    }
  });
}

export function useFaculty() {
  return useQuery({
    queryKey: ["faculty"],
    queryFn: async () => {
      await new Promise(r => setTimeout(r, 400));
      return MOCK_FACULTY;
    }
  });
}

export function useResults() {
  return useQuery({
    queryKey: ["results"],
    queryFn: async () => {
      await new Promise(r => setTimeout(r, 400));
      return MOCK_RESULTS;
    }
  });
}

export function useTestimonials() {
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      await new Promise(r => setTimeout(r, 400));
      return MOCK_TESTIMONIALS;
    }
  });
}

export function useSubmitContact() {
  return useMutation({
    mutationFn: async (data: any) => {
      await new Promise(r => setTimeout(r, 1000));
      console.log("Form submitted", data);
      return { success: true };
    }
  });
}
