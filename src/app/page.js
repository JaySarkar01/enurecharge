'use client'

import { useState, useEffect } from "react";
import { Menu, X, ChevronLeft, ChevronRight, Home, Info, Phone, Briefcase, LogIn, UserPlus, Shield } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Autoplay, Navigation, EffectFade } from "swiper/modules";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: session } = useSession();
  const [banners, setBanners] = useState([]);
  const router = useRouter();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch banners
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await fetch("/api/bannerupload");
        const data = await response.json();
        setBanners(Array.isArray(data.data) ? data.data : []);
      } catch (error) {
        console.error("Error fetching banners:", error);
        setBanners([]);
      }
    };
    fetchBanners();
  }, []);

  // Redirect if session exists
  useEffect(() => {
    if (session) {
      router.push("/dashboard");
    }
  }, [session, router]);

  const navItems = [
    { name: "Home", href: "/", icon: <Home className="w-4 h-4 mr-2" /> },
    { name: "About", href: "/about", icon: <Info className="w-4 h-4 mr-2" /> },
    { name: "Services", href: "/services", icon: <Briefcase className="w-4 h-4 mr-2" /> },
    { name: "Contact", href: "/contact", icon: <Phone className="w-4 h-4 mr-2" /> },
  ];

  return (
    <>
      {/* Enhanced Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/95 backdrop-blur-md shadow-lg py-2" 
          : "bg-gradient-to-r from-blue-600 to-indigo-700 py-4"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className={`p-2 rounded-lg transition-all duration-300 ${
                scrolled ? "bg-blue-100" : "bg-white/10"
              }`}>
                <Shield className={`w-6 h-6 ${
                  scrolled ? "text-blue-600" : "text-white"
                }`} />
              </div>
              <div>
                <span className={`text-2xl font-bold tracking-tight ${
                  scrolled ? "text-gray-800" : "text-white"
                }`}>
                  GO-DOCS
                </span>
                <p className={`text-xs mt-[-4px] ${
                  scrolled ? "text-gray-600" : "text-blue-100"
                }`}>
                  Secure Document Services
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center px-4 py-2 rounded-lg transition-all duration-200 ${
                    scrolled
                      ? "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
              
              {/* Auth Buttons */}
              <div className="flex items-center space-x-3 ml-6">
                <button
                  onClick={() => router.push("/signup")}
                  className={`px-5 py-2.5 rounded-lg font-semibold transition-all duration-200 flex items-center ${
                    scrolled
                      ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-md"
                      : "bg-white text-blue-600 hover:bg-blue-50 shadow-lg"
                  }`}
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Sign Up
                </button>
                <button
                  onClick={() => router.push("/login")}
                  className={`px-5 py-2.5 rounded-lg font-semibold transition-all duration-200 flex items-center ${
                    scrolled
                      ? "bg-gray-100 text-gray-800 hover:bg-gray-200 border border-gray-300"
                      : "bg-white/20 text-white border border-white/30 hover:bg-white/30 backdrop-blur-sm"
                  }`}
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Login
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-lg transition-all ${
                scrolled
                  ? "text-gray-800 hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden transition-all duration-300 overflow-hidden ${
            isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}>
            <div className={`py-4 rounded-xl ${
              scrolled ? "bg-white shadow-lg" : "bg-white/10 backdrop-blur-md"
            }`}>
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center px-4 py-3 mx-2 rounded-lg transition-all ${
                    scrolled
                      ? "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                      : "text-white hover:bg-white/20"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 px-4 pt-4 mt-4 border-t border-gray-200">
                <button
                  onClick={() => {
                    router.push("/signup");
                    setIsOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all flex items-center justify-center"
                >
                  <UserPlus className="w-5 h-5 mr-2" />
                  Create Account
                </button>
                <button
                  onClick={() => {
                    router.push("/login");
                    setIsOpen(false);
                  }}
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    scrolled
                      ? "bg-gray-100 text-gray-800 hover:bg-gray-200"
                      : "bg-white/20 text-white hover:bg-white/30"
                  }`}
                >
                  <LogIn className="w-5 h-5 mr-2 inline" />
                  Login to Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Banner Slider */}
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {banners.length > 0 ? (
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* Banner Slider with Swiper */}
              <Swiper
                modules={[Pagination, Autoplay, Navigation, EffectFade]}
                spaceBetween={0}
                slidesPerView={1}
                pagination={{
                  clickable: true,
                  dynamicBullets: true,
                }}
                navigation={{
                  nextEl: '.swiper-button-next',
                  prevEl: '.swiper-button-prev',
                }}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                }}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                loop={true}
                className="rounded-2xl"
              >
                {banners.map((banner, index) => (
                  <SwiperSlide key={index}>
                    <div className="relative h-[500px] md:h-[600px] w-full">
                      <Image
                        src={`/api/uploads${banner.image.replace("/uploads", "")}`}
                        alt={banner.title}
                        fill
                        className="object-cover"
                        sizes="100vw"
                        priority={index === 0}
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
                      
                      {/* Banner Content */}
                      <div className="absolute inset-0 flex items-center">
                        <div className="max-w-3xl px-8 md:px-16 text-white">
                          <span className="inline-block px-4 py-1.5 bg-blue-500/80 backdrop-blur-sm rounded-full text-sm font-semibold mb-4">
                            New Service Available
                          </span>
                          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                            {banner.title}
                          </h1>
                          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
                            {banner.description || "Secure and efficient government document services at your fingertips"}
                          </p>
                          <div className="flex flex-wrap gap-4">
                            <button
                              onClick={() => router.push("/signup")}
                              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                              Get Started Free
                            </button>
                            <button
                              onClick={() => router.push("/services")}
                              className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-lg font-semibold hover:bg-white/30 transition-all"
                            >
                              Explore Services
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              

              {/* Bottom Indicators */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex space-x-2">
                {banners.map((_, index) => (
                  <button
                    key={index}
                    className="w-3 h-3 rounded-full bg-white/50 hover:bg-white transition-all"
                    onClick={() => {
                      // Implement slide navigation
                      const swiper = document.querySelector('.swiper').swiper;
                      swiper.slideTo(index);
                    }}
                  />
                ))}
              </div>
            </div>
          ) : (
            // Fallback Banner when no banners are available
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-r from-blue-600 to-indigo-700">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white px-8">
                  <Shield className="w-24 h-24 mx-auto mb-6 opacity-20" />
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Welcome to GO-DOSC
                  </h1>
                  <p className="text-xl mb-8 max-w-2xl mx-auto">
                    Your secure gateway to government document services
                  </p>
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={() => router.push("/signup")}
                      className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg"
                    >
                      Get Started
                    </button>
                    <button
                      onClick={() => router.push("/about")}
                      className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-lg font-semibold hover:bg-white/30 transition-all"
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Stats Section under banner */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { value: "10,000+", label: "Happy Customers", color: "from-blue-500 to-cyan-500" },
              { value: "99%", label: "Success Rate", color: "from-green-500 to-emerald-500" },
              { value: "24/7", label: "Support Available", color: "from-purple-500 to-pink-500" },
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className={`h-1 w-20 mb-4 rounded-full bg-gradient-to-r ${stat.color}`}></div>
                <div className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Ready to Simplify Your Document Process?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who have streamlined their government document processing with GO-DOSC
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => router.push("/signup")}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center"
              >
                <UserPlus className="w-5 h-5 mr-2" />
                Create Free Account
              </button>
              <button
                onClick={() => router.push("/contact")}
                className="px-8 py-3 bg-white text-gray-800 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-all flex items-center"
              >
                <Phone className="w-5 h-5 mr-2" />
                Contact Sales
              </button>
            </div>
            <p className="mt-6 text-gray-500 text-sm">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </>
  );
}