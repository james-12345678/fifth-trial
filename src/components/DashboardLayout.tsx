import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import {
  User,
  BookOpen,
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  GraduationCap,
  Archive,
  MoreHorizontal,
  ArrowRight,
  Trophy,
  UserCircle,
  CreditCard,
  Bell,
} from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      name: "My Twin",
      href: "/train-your-twin-app",
      icon: User,
      current: location.pathname === "/train-your-twin-app",
    },
    {
      name: "Milestones",
      href: "/train-your-twin-app/milestones",
      icon: Trophy,
      current: location.pathname === "/train-your-twin-app/milestones",
    },
    {
      name: "Daily Tasks",
      href: "/train-your-twin-app/tasks",
      icon: Calendar,
      current: location.pathname === "/train-your-twin-app/tasks",
    },
    {
      name: "Twin Courses",
      href: "/train-your-twin-app/courses",
      icon: GraduationCap,
      current: location.pathname === "/train-your-twin-app/courses",
      locked: false,
    },
    {
      name: "Volumes",
      href: "/train-your-twin-app/volumes",
      icon: Archive,
      current: location.pathname === "/train-your-twin-app/volumes",
    },
    {
      name: "Settings",
      href: "/train-your-twin-app/settings",
      icon: Settings,
      current: location.pathname === "/train-your-twin-app/settings",
    },
    {
      name: "Analytics",
      href: "/train-your-twin-app/analytics",
      icon: BarChart3,
      current: location.pathname === "/train-your-twin-app/analytics",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header */}
      <header className="bg-gradient-to-r from-white via-neural-blue/8 to-electric-teal/10 border-b border-gradient-to-r border-from-logo-teal/30 border-to-electric-teal/30 sticky top-0 z-40 backdrop-blur-sm shadow-md shadow-logo-teal/15">
        <div className="header-container mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex h-16 sm:h-18 lg:h-20 xl:h-24 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-4 sm:space-x-6 lg:space-x-8">
              <Link
                to="/"
                className="flex items-center hover:opacity-80 transition-opacity"
              >
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F4a7a6514fd9745e39ed72bb4e2406e93%2Fc431444156984e9699826882fee07f4a?format=webp&width=800"
                  alt="Anansi AI"
                  className="responsive-logo header-logo h-10 w-10 sm:h-12 sm:w-12 lg:h-16 lg:w-16 xl:h-20 xl:w-20 2xl:h-24 2xl:w-24"
                />
                <span className="header-text ml-2 sm:ml-3 text-lg sm:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl font-bold bg-gradient-to-r from-logo-teal to-logo-blue bg-clip-text text-transparent whitespace-nowrap hidden sm:block">
                  Anansi AI
                </span>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex space-x-1">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`
                        flex items-center space-x-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group font-poppins
                        ${
                          item.current
                            ? "bg-gradient-to-r from-logo-teal to-logo-blue text-white shadow-md shadow-logo-teal/25"
                            : item.locked
                              ? "text-foreground/80 cursor-not-allowed hover:bg-muted/30"
                              : "text-foreground hover:text-foreground hover:bg-gradient-to-r hover:from-neural-blue/8 hover:to-electric-teal/8 hover:shadow-sm"
                        }
                      `}
                      onClick={(e) => {
                        if (item.locked) {
                          e.preventDefault();
                        }
                      }}
                    >
                      <Icon
                        className={`h-4 w-4 ${item.locked ? "opacity-50" : ""} ${!item.current && !item.locked ? "group-hover:scale-110" : ""} transition-transform`}
                      />
                      <span
                        className={`${item.locked ? "opacity-50" : ""} whitespace-nowrap`}
                      >
                        {item.name}
                      </span>
                      {item.locked && (
                        <div className="w-3 h-3 rounded-full border border-muted-foreground/30 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
                        </div>
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Tablet Navigation - Horizontal Scroll */}
              <nav
                className="hidden md:flex lg:hidden overflow-x-auto"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                <div className="flex space-x-1 min-w-max px-2">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        className={`
                          flex flex-col items-center px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 min-w-[4rem] font-poppins
                          ${
                            item.current
                              ? "bg-gradient-to-r from-electric-teal to-cyber-blue text-white shadow-sm"
                              : item.locked
                                ? "text-foreground/80 cursor-not-allowed hover:bg-muted/30"
                                : "text-foreground hover:text-foreground hover:bg-muted/50"
                          }
                        `}
                        onClick={(e) => {
                          if (item.locked) {
                            e.preventDefault();
                          }
                        }}
                      >
                        <Icon
                          className={`h-4 w-4 ${item.locked ? "opacity-50" : ""} mb-1`}
                        />
                        <span
                          className={`${item.locked ? "opacity-50" : ""} text-center leading-none`}
                        >
                          {item.name === "Twin Courses"
                            ? "Courses"
                            : item.name === "Daily Tasks"
                              ? "Daily Tasks"
                              : item.name}
                        </span>
                        {item.locked && (
                          <div className="w-2 h-2 rounded-full border border-muted-foreground/30 flex items-center justify-center mt-1">
                            <div className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                          </div>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </nav>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Twin Status */}
              <div className="hidden lg:flex items-center space-x-3 bg-gradient-to-r from-neural-blue/12 to-electric-teal/12 px-3 py-2 rounded-lg border border-gradient-to-r border-from-ai-accent/40 border-to-cyber-blue/40 shadow-md backdrop-blur-sm">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-electric-teal to-cyber-blue flex items-center justify-center shadow-md ring-2 ring-white/20">
                  <User className="h-3 w-3 text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    My Twin
                  </p>
                  <p className="text-xs text-foreground">
                    {user?.completedAutobiography ? "Ready" : "Learning"}
                  </p>
                </div>
              </div>

              {/* User Menu */}
              <div className="flex items-center space-x-2">
                <div className="hidden sm:block text-xs text-foreground font-semibold font-poppins">
                  {user?.name}
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-electric-teal to-neural-blue flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-ai-accent/30">
                  {user?.name?.charAt(0) || "U"}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  title="Sign out"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden relative p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background/95 backdrop-blur-sm">
            <div className="px-3 py-2 space-y-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`
                      flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 touch-manipulation min-h-[48px] font-poppins
                      ${
                        item.current
                          ? "bg-gradient-to-r from-logo-teal to-logo-blue text-white shadow-lg"
                          : item.locked
                            ? "text-foreground/80 cursor-not-allowed bg-muted/20"
                            : "text-foreground hover:text-foreground hover:bg-muted/60 active:bg-muted/80"
                      }
                    `}
                    onClick={(e) => {
                      if (item.locked) {
                        e.preventDefault();
                      } else {
                        setMobileMenuOpen(false);
                      }
                    }}
                  >
                    <div
                      className={`p-2 rounded-lg ${
                        item.current
                          ? "bg-white/20"
                          : item.locked
                            ? "bg-muted/30"
                            : "bg-gradient-to-br from-neural-blue/10 to-electric-teal/10"
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${item.locked ? "opacity-50" : item.current ? "text-white" : "text-electric-teal"}`}
                      />
                    </div>
                    <div className="flex-1">
                      <span
                        className={`${item.locked ? "opacity-50" : ""} font-semibold`}
                      >
                        {item.name}
                      </span>
                      {item.name === "My Twin" && (
                        <p className="text-xs opacity-70 mt-0.5">
                          Your AI assistant
                        </p>
                      )}
                      {item.name === "Daily Tasks" && (
                        <p className="text-xs opacity-70 mt-0.5">
                          Training activities
                        </p>
                      )}
                      {item.name === "Twin Courses" && (
                        <p className="text-xs opacity-70 mt-0.5">
                          Skill development
                        </p>
                      )}
                    </div>
                    {item.locked && (
                      <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/30 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                      </div>
                    )}
                    {!item.locked && !item.current && (
                      <ArrowRight className="h-4 w-4 text-foreground/80" />
                    )}
                  </Link>
                );
              })}

              {/* Mobile user actions */}
              <div className="pt-3 border-t border-border/50 mt-3">
                <Link
                  to="/"
                  className="flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted/60 active:bg-muted/80 transition-all duration-200 touch-manipulation min-h-[48px]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="p-2 rounded-lg bg-muted/30">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <span className="font-semibold">Back to AnansiAI</span>
                    <p className="text-xs opacity-70 mt-0.5">Marketing site</p>
                  </div>
                  <ArrowRight className="h-3 w-3 text-foreground/80" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 min-h-0 bg-gradient-to-br from-neural-blue/6 via-electric-teal/4 to-cyber-blue/6">
        <div className="h-full max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 py-4 sm:py-6 lg:py-8">
          <div className="h-full overflow-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
