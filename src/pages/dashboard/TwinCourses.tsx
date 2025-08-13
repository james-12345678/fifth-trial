import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  Clock,
  Star,
  Users,
  Search,
  PlayCircle,
  Plus,
  Brain,
  Target,
  Zap,
  Award,
  TrendingUp,
  Code,
  Palette,
  Database,
  Shield,
  Cpu,
  Camera,
  Monitor,
  Headphones,
  Lightbulb,
  BarChart3,
  Settings,
  Smile,
  Music,
  Microscope,
  Gavel,
  Leaf,
  PenTool,
  Megaphone,
  Heart,
  Calculator,
  Globe,
  Briefcase,
  Share2,
  Sparkles,
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  description: string;
  faculty: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  students: number;
  rating: number;
  progress?: number;
  icon: any;
  color: string;
  disciplines: string[];
  locked?: boolean;
}

const TwinCourses = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState("All Faculties");

  // Complete Faculty List (as originally designed)
  const faculties = [
    "All Faculties",
    "Faculty of Technology & Engineering",
    "Faculty of Business & Management", 
    "Faculty of Arts & Humanities",
    "Faculty of Health & Medicine",
    "Faculty of Natural Sciences",
    "Faculty of Social Sciences",
    "Faculty of Education & Psychology",
    "Faculty of Environmental Studies",
    "Faculty of Media & Communications",
    "Faculty of Law & Governance"
  ];

  // Complete Course Catalog (restored from original design)
  const courses: Course[] = [
    // Faculty of Technology & Engineering
    {
      id: "cs-fundamentals",
      title: "Computer Science Fundamentals",
      description: "Core programming and computational thinking",
      faculty: "Faculty of Technology & Engineering",
      category: "Computer Science",
      level: "Beginner",
      duration: "8 weeks",
      students: 12847,
      rating: 4.9,
      progress: 45,
      icon: Monitor,
      color: "from-blue-500 to-blue-600",
      disciplines: ["Programming Logic", "Data Structures", "Algorithms", "Software Design"],
      locked: false
    },
    {
      id: "web-development",
      title: "Web Development",
      description: "HTML, CSS, JavaScript fundamentals",
      faculty: "Faculty of Technology & Engineering",
      category: "Web Development",
      level: "Beginner",
      duration: "6 weeks",
      students: 8932,
      rating: 4.8,
      icon: Code,
      color: "from-green-500 to-green-600",
      disciplines: ["HTML5", "CSS3", "JavaScript ES6+", "Responsive Design", "DOM Manipulation"],
      locked: false
    },
    {
      id: "app-development",
      title: "App Development",
      description: "Android/iOS mobile development",
      faculty: "Faculty of Technology & Engineering",
      category: "Mobile Development",
      level: "Intermediate",
      duration: "10 weeks",
      students: 5634,
      rating: 4.7,
      icon: Headphones,
      color: "from-purple-500 to-purple-600",
      disciplines: ["Android Studio", "iOS Swift", "React Native", "Flutter", "App Store Deployment"],
      locked: true
    },
    {
      id: "software-engineering",
      title: "Software Engineering Principles",
      description: "Best practices and methodologies",
      faculty: "Faculty of Technology & Engineering",
      category: "Software Engineering",
      level: "Advanced",
      duration: "7 weeks",
      students: 7123,
      rating: 4.6,
      icon: Shield,
      color: "from-orange-500 to-orange-600",
      disciplines: ["Agile Methodology", "Version Control", "Testing", "Code Review", "Project Management"],
      locked: true
    },
    {
      id: "ai-prompting",
      title: "AI Prompting & Responsible Use",
      description: "AI tools and ethical implementation",
      faculty: "Faculty of Technology & Engineering",
      category: "Artificial Intelligence",
      level: "Intermediate",
      duration: "4 weeks",
      students: 15632,
      rating: 4.9,
      progress: 65,
      icon: Brain,
      color: "from-electric-teal to-cyber-blue",
      disciplines: ["Prompt Engineering", "AI Ethics", "ChatGPT Integration", "AI Safety", "Responsible AI"],
      locked: false
    },
    {
      id: "data-science-ml",
      title: "Data Science & Machine Learning",
      description: "Data analysis and ML fundamentals",
      faculty: "Faculty of Technology & Engineering",
      category: "Data Science",
      level: "Advanced",
      duration: "12 weeks",
      students: 4567,
      rating: 4.8,
      icon: BarChart3,
      color: "from-pink-500 to-pink-600",
      disciplines: ["Python for Data Science", "Statistics", "Machine Learning", "Data Visualization", "Neural Networks"],
      locked: true
    },
    {
      id: "robotics-automation",
      title: "Robotics & Automation",
      description: "Robotics programming and automation",
      faculty: "Faculty of Technology & Engineering",
      category: "Robotics",
      level: "Advanced",
      duration: "14 weeks",
      students: 2134,
      rating: 4.5,
      icon: Settings,
      color: "from-indigo-500 to-indigo-600",
      disciplines: ["Arduino Programming", "Sensor Integration", "Motor Control", "Automation Systems", "ROS"],
      locked: true
    },
    {
      id: "iot-systems",
      title: "Internet of Things (IoT)",
      description: "Connected devices and smart systems",
      faculty: "Faculty of Technology & Engineering",
      category: "IoT",
      level: "Intermediate",
      duration: "8 weeks",
      students: 3421,
      rating: 4.4,
      icon: Cpu,
      color: "from-cyan-500 to-cyan-600",
      disciplines: ["IoT Architecture", "Sensor Networks", "MQTT Protocol", "Edge Computing", "Smart Home Systems"],
      locked: true
    },
    {
      id: "cybersecurity",
      title: "Cybersecurity Essentials",
      description: "Security fundamentals and best practices",
      faculty: "Faculty of Technology & Engineering",
      category: "Cybersecurity",
      level: "Intermediate",
      duration: "6 weeks",
      students: 6789,
      rating: 4.6,
      icon: Shield,
      color: "from-red-500 to-red-600",
      disciplines: ["Network Security", "Ethical Hacking", "Encryption", "Security Auditing", "Incident Response"],
      locked: false
    },
    {
      id: "cloud-infrastructure",
      title: "Cloud Infrastructure",
      description: "Cloud computing and deployment",
      faculty: "Faculty of Technology & Engineering",
      category: "Cloud Computing",
      level: "Advanced",
      duration: "9 weeks",
      students: 4321,
      rating: 4.7,
      icon: Database,
      color: "from-gray-500 to-gray-600",
      disciplines: ["AWS Fundamentals", "Docker", "Kubernetes", "CI/CD", "Infrastructure as Code"],
      locked: true
    },

    // Faculty of Business & Management
    {
      id: "business-strategy",
      title: "Business Strategy & Planning",
      description: "Strategic thinking and business planning",
      faculty: "Faculty of Business & Management",
      category: "Strategy",
      level: "Intermediate",
      duration: "6 weeks",
      students: 8456,
      rating: 4.5,
      icon: Target,
      color: "from-emerald-500 to-emerald-600",
      disciplines: ["Strategic Planning", "Market Analysis", "Business Models", "SWOT Analysis", "Financial Planning"],
      locked: false
    },
    {
      id: "digital-marketing",
      title: "Digital Marketing",
      description: "Modern marketing strategies and tools",
      faculty: "Faculty of Business & Management",
      category: "Marketing",
      level: "Beginner",
      duration: "5 weeks",
      students: 12456,
      rating: 4.6,
      icon: Share2,
      color: "from-violet-500 to-violet-600",
      disciplines: ["Social Media Marketing", "SEO/SEM", "Content Marketing", "Analytics", "Email Marketing"],
      locked: false
    },
    {
      id: "entrepreneurship",
      title: "Entrepreneurship",
      description: "Starting and scaling businesses",
      faculty: "Faculty of Business & Management",
      category: "Entrepreneurship",
      level: "Advanced",
      duration: "8 weeks",
      students: 5432,
      rating: 4.4,
      icon: Sparkles,
      color: "from-amber-500 to-amber-600",
      disciplines: ["Business Formation", "Venture Capital", "Product Development", "Market Entry", "Growth Strategies"],
      locked: true
    },

    // Faculty of Arts & Humanities
    {
      id: "creative-writing",
      title: "Creative Writing",
      description: "Fiction, poetry, and creative expression",
      faculty: "Faculty of Arts & Humanities",
      category: "Writing",
      level: "Beginner",
      duration: "6 weeks",
      students: 6789,
      rating: 4.3,
      icon: PenTool,
      color: "from-rose-500 to-rose-600",
      disciplines: ["Fiction Writing", "Poetry", "Screenwriting", "Creative Non-fiction", "Literary Analysis"],
      locked: false
    },
    {
      id: "digital-art-design",
      title: "Digital Art & Design",
      description: "Modern digital creative tools",
      faculty: "Faculty of Arts & Humanities",
      category: "Design",
      level: "Intermediate",
      duration: "7 weeks",
      students: 8765,
      rating: 4.7,
      icon: Palette,
      color: "from-fuchsia-500 to-fuchsia-600",
      disciplines: ["Photoshop", "Illustrator", "UI/UX Design", "Digital Painting", "3D Modeling"],
      locked: false
    },

    // Faculty of Health & Medicine
    {
      id: "public-health",
      title: "Public Health Fundamentals",
      description: "Community health and wellness",
      faculty: "Faculty of Health & Medicine",
      category: "Public Health",
      level: "Beginner",
      duration: "8 weeks",
      students: 5432,
      rating: 4.5,
      icon: Heart,
      color: "from-green-500 to-green-600",
      disciplines: ["Epidemiology", "Health Policy", "Community Health", "Disease Prevention", "Health Education"],
      locked: false
    },
    {
      id: "mental-health",
      title: "Mental Health Awareness",
      description: "Psychology and mental wellness",
      faculty: "Faculty of Health & Medicine",
      category: "Mental Health",
      level: "Intermediate",
      duration: "6 weeks",
      students: 7654,
      rating: 4.6,
      icon: Brain,
      color: "from-sky-500 to-sky-600",
      disciplines: ["Psychology Basics", "Stress Management", "Mental Health Support", "Therapy Techniques", "Wellness Programs"],
      locked: true
    },

    // Faculty of Natural Sciences
    {
      id: "environmental-science",
      title: "Environmental Science",
      description: "Climate and sustainability studies",
      faculty: "Faculty of Natural Sciences",
      category: "Environmental Science",
      level: "Intermediate",
      duration: "10 weeks",
      students: 4321,
      rating: 4.4,
      icon: Leaf,
      color: "from-lime-500 to-lime-600",
      disciplines: ["Climate Science", "Conservation", "Renewable Energy", "Ecosystem Analysis", "Environmental Policy"],
      locked: false
    },
    {
      id: "applied-mathematics",
      title: "Applied Mathematics",
      description: "Mathematical modeling and analysis",
      faculty: "Faculty of Natural Sciences",
      category: "Mathematics",
      level: "Advanced",
      duration: "12 weeks",
      students: 3456,
      rating: 4.3,
      icon: Calculator,
      color: "from-slate-500 to-slate-600",
      disciplines: ["Calculus", "Statistics", "Linear Algebra", "Differential Equations", "Mathematical Modeling"],
      locked: true
    },

    // Faculty of Social Sciences
    {
      id: "psychology-behavior",
      title: "Psychology & Human Behavior",
      description: "Understanding human psychology",
      faculty: "Faculty of Social Sciences",
      category: "Psychology",
      level: "Beginner",
      duration: "7 weeks",
      students: 9876,
      rating: 4.5,
      icon: Users,
      color: "from-indigo-500 to-indigo-600",
      disciplines: ["Cognitive Psychology", "Social Psychology", "Behavioral Analysis", "Research Methods", "Human Development"],
      locked: false
    },

    // Faculty of Education & Psychology
    {
      id: "educational-technology",
      title: "Educational Technology",
      description: "Technology in learning environments",
      faculty: "Faculty of Education & Psychology",
      category: "Education",
      level: "Intermediate",
      duration: "6 weeks",
      students: 5678,
      rating: 4.4,
      icon: Monitor,
      color: "from-orange-500 to-orange-600",
      disciplines: ["Learning Management Systems", "Educational Apps", "Online Teaching", "Assessment Tools", "Digital Literacy"],
      locked: false
    },

    // Faculty of Environmental Studies
    {
      id: "sustainable-development",
      title: "Sustainable Development",
      description: "Sustainability and environmental policy",
      faculty: "Faculty of Environmental Studies",
      category: "Sustainability",
      level: "Intermediate",
      duration: "8 weeks",
      students: 4567,
      rating: 4.6,
      icon: Globe,
      color: "from-teal-500 to-teal-600",
      disciplines: ["Sustainability Planning", "Environmental Impact", "Green Technology", "Policy Development", "Resource Management"],
      locked: false
    },

    // Faculty of Media & Communications
    {
      id: "digital-media",
      title: "Digital Media Production",
      description: "Video, audio, and multimedia content",
      faculty: "Faculty of Media & Communications",
      category: "Media Production",
      level: "Intermediate",
      duration: "9 weeks",
      students: 6543,
      rating: 4.5,
      icon: Camera,
      color: "from-red-500 to-red-600",
      disciplines: ["Video Production", "Audio Engineering", "Photography", "Journalism", "Broadcasting"],
      locked: false
    },

    // Faculty of Law & Governance
    {
      id: "legal-studies",
      title: "Legal Studies Foundation",
      description: "Legal principles and systems",
      faculty: "Faculty of Law & Governance",
      category: "Law",
      level: "Advanced",
      duration: "10 weeks",
      students: 3456,
      rating: 4.3,
      icon: Gavel,
      color: "from-gray-500 to-gray-600",
      disciplines: ["Constitutional Law", "Contract Law", "Legal Research", "Ethics", "Civic Responsibility"],
      locked: true
    }
  ];

  // Filter courses based on faculty and search
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.disciplines.some(d => d.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFaculty = selectedFaculty === "All Faculties" || course.faculty === selectedFaculty;
    return matchesSearch && matchesFaculty;
  });

  // Get available/locked counts for current selection
  const availableCourses = filteredCourses.filter(c => !c.locked);
  const lockedCourses = filteredCourses.filter(c => c.locked);
  const inProgressCourses = filteredCourses.filter(c => c.progress);

  return (
    <div className="min-h-screen bg-gradient-to-br from-neural-blue/4 via-electric-teal/3 to-cyber-blue/4">
      <div className="space-y-4 max-w-7xl mx-auto p-4">
      {/* Simple Header */}
      <div className="mb-4">
        <h1 className="text-base font-semibold mb-1 text-gray-900 dark:text-white">
          Twin Courses
        </h1>
        <p className="text-xs text-gray-700 dark:text-gray-300">
          Complete academic course catalog across all faculties
        </p>
      </div>

      {/* Search and Faculty Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-foreground/80" />
          <Input
            placeholder="Search courses, disciplines, or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 text-sm"
          />
        </div>

        <div className="sm:w-64">
          <Select value={selectedFaculty} onValueChange={setSelectedFaculty}>
            <SelectTrigger className="text-sm border-electric-teal/30 focus:ring-electric-teal/30">
              <SelectValue placeholder="Select faculty..." />
            </SelectTrigger>
            <SelectContent>
              {faculties.map((faculty) => (
                <SelectItem key={faculty} value={faculty} className="text-sm">
                  {faculty === "All Faculties" ? "All Faculties" : faculty.replace("Faculty of ", "")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Quick Stats for Selected Faculty */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <Card className="bg-gradient-to-br from-electric-teal/10 to-cyber-blue/10 border-electric-teal/30 shadow-md">
          <CardContent className="p-3 text-center">
            <div className="text-lg font-bold text-electric-teal">
              {filteredCourses.length}
            </div>
            <div className="text-xs text-gray-900 dark:text-white font-semibold">Total Courses</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-neural-blue/10 to-ai-accent/10 border-neural-blue/30 shadow-md">
          <CardContent className="p-3 text-center">
            <div className="text-lg font-bold text-neural-blue">
              {availableCourses.length}
            </div>
            <div className="text-xs text-gray-900 dark:text-white font-semibold">Available</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-ai-accent/10 to-electric-teal/10 border-ai-accent/30 shadow-md">
          <CardContent className="p-3 text-center">
            <div className="text-lg font-bold text-ai-accent">
              {inProgressCourses.length}
            </div>
            <div className="text-xs text-gray-900 dark:text-white font-semibold">In Progress</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-cyber-blue/10 to-neural-blue/10 border-cyber-blue/30 shadow-md">
          <CardContent className="p-3 text-center">
            <div className="text-lg font-bold text-cyber-blue">
              {lockedCourses.length}
            </div>
            <div className="text-xs text-gray-900 dark:text-white font-semibold">Locked</div>
          </CardContent>
        </Card>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredCourses.map((course) => {
          const Icon = course.icon;
          return (
            <Card
              key={course.id}
              className={`hover:shadow-lg hover:shadow-electric-teal/20 transition-all duration-300 cursor-pointer bg-gradient-to-br from-white to-neural-blue/8 border-electric-teal/30 shadow-sm ${
                course.locked ? 'opacity-75' : ''
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${course.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm leading-tight mb-1 text-gray-900 dark:text-white">
                      {course.title}
                    </h3>
                    <p className="text-xs text-gray-800 dark:text-gray-100 line-clamp-2 font-medium">
                      {course.description}
                    </p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0 space-y-3">
                {/* Faculty and Category */}
                <div className="text-xs text-gray-800 dark:text-gray-200 font-semibold">
                  {course.faculty.replace("Faculty of ", "")} • {course.category}
                </div>

                {/* Course Stats */}
                <div className="flex items-center gap-4 text-xs text-gray-800 dark:text-gray-200 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {course.students.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    {course.rating}
                  </span>
                </div>

                {/* Level and Status */}
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs border-electric-teal/40 text-electric-teal bg-electric-teal/5 font-medium">
                    {course.level}
                  </Badge>
                  {course.locked && (
                    <Badge variant="outline" className="text-xs border-red-400 text-red-700 bg-red-50 font-medium">
                      Locked
                    </Badge>
                  )}
                </div>

                {/* Disciplines Preview */}
                <div className="space-y-1">
                  <div className="text-xs font-bold text-gray-900 dark:text-white">Key Skills:</div>
                  <div className="flex flex-wrap gap-1">
                    {course.disciplines.slice(0, 2).map((discipline, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs border-electric-teal/40 text-electric-teal bg-electric-teal/5 font-medium">
                        {discipline}
                      </Badge>
                    ))}
                    {course.disciplines.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{course.disciplines.length - 2} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Progress Bar (if enrolled) */}
                {course.progress && (
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-gray-900 dark:text-white">Progress</span>
                      <span className="text-xs text-gray-800 dark:text-gray-200 font-semibold">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className="bg-gradient-to-r from-electric-teal to-cyber-blue h-1.5 rounded-full transition-all"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <Button 
                  size="sm" 
                  disabled={course.locked}
                  className={`w-full text-xs ${
                    course.locked 
                      ? "opacity-50 cursor-not-allowed" 
                      : course.progress 
                        ? "bg-gradient-to-r from-electric-teal to-cyber-blue" 
                        : "bg-gradient-to-r from-electric-teal to-cyber-blue"
                  }`}
                >
                  {course.locked ? (
                    "Locked"
                  ) : course.progress ? (
                    <>
                      <PlayCircle className="h-3 w-3 mr-1" />
                      Continue
                    </>
                  ) : (
                    <>
                      <Plus className="h-3 w-3 mr-1" />
                      Start Course
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredCourses.length === 0 && (
        <div className="text-center py-8">
          <BookOpen className="h-12 w-12 text-foreground/80 mx-auto mb-3" />
          <h3 className="text-sm font-medium mb-1">No courses found</h3>
          <p className="text-xs text-foreground/80">
            Try adjusting your search or faculty filter
          </p>
        </div>
      )}

      {/* Faculty Description */}
      {selectedFaculty !== "All Faculties" && (
        <Card className="bg-gradient-to-r from-electric-teal/8 to-cyber-blue/8 border-electric-teal/30 mt-6 shadow-lg">
          <CardContent className="p-4">
            <h3 className="text-sm font-bold mb-2 text-gray-900 dark:text-white">{selectedFaculty}</h3>
            <p className="text-xs text-gray-800 dark:text-gray-100 font-medium">
              {selectedFaculty === "Faculty of Technology & Engineering" && "Comprehensive technology education for the digital age covering programming, AI, cybersecurity, and emerging technologies."}
              {selectedFaculty === "Faculty of Business & Management" && "Strategic business skills for modern entrepreneurs including marketing, strategy, and leadership development."}
              {selectedFaculty === "Faculty of Arts & Humanities" && "Creative expression and cultural understanding through writing, design, and artistic disciplines."}
              {selectedFaculty === "Faculty of Health & Medicine" && "Health sciences and medical knowledge focusing on public health and mental wellness."}
              {selectedFaculty === "Faculty of Natural Sciences" && "Scientific inquiry and research methods in environmental science and applied mathematics."}
              {selectedFaculty === "Faculty of Social Sciences" && "Understanding society and human behavior through psychology and social research."}
              {selectedFaculty === "Faculty of Education & Psychology" && "Teaching methods and learning psychology for educational technology advancement."}
              {selectedFaculty === "Faculty of Environmental Studies" && "Sustainability and environmental stewardship for a better future."}
              {selectedFaculty === "Faculty of Media & Communications" && "Digital media and effective communication in the modern world."}
              {selectedFaculty === "Faculty of Law & Governance" && "Legal principles and governance systems for civic responsibility."}
            </p>
          </CardContent>
        </Card>
      )}
      </div>
    </div>
  );
};

export default TwinCourses;
