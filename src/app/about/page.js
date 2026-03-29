"use client";
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from "lucide-react";
import React from 'react';
import { 
  Shield, 
  Zap, 
  Users, 
  FileText, 
  Globe, 
  TrendingUp,
  CheckCircle,
  Lock,
  Database,
  RefreshCw
} from 'lucide-react';

const AboutUs = () => {
    const [isOpen, setIsOpen] = useState(false);
    
  return (
    <>
        <nav className="bg-white shadow-md p-4 fixed top-0 left-0 right-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10">
        <Link href="/">
          <span className="text-2xl font-bold text-gray-800">GO-DOCS</span>
        </Link>
        <button
          className="md:hidden p-2 text-gray-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
        <ul
          className={`md:flex md:space-x-6 absolute md:static bg-white md:bg-transparent w-full md:w-auto left-0 md:flex-row flex-col items-center p-6 md:p-0 transition-all duration-300 ease-in-out ${isOpen ? "top-16 shadow-lg" : "top-[-300px]"}`}
        >
          <li className="py-3 md:py-0">
            <Link href="/about" className="text-lg text-gray-800 hover:text-blue-600">About</Link>
          </li>
          <li className="py-3 md:py-0">
            <Link href="/services" className="text-lg text-gray-800 hover:text-blue-600">Services</Link>
          </li>
          <li className="py-3 md:py-0">
            <Link href="/contact" className="text-lg text-gray-800 hover:text-blue-600">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
     <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About GO-DOSC
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Secure & Streamlined Online Government Document Management System
          </p>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Transforming traditional government documentation with digital efficiency, 
            transparency, and accessibility for every citizen.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our Mission
              </h2>
              <p className="text-gray-600 mb-6 text-lg">
                To revolutionize government document processing by replacing offline 
                systems with a secure, transparent, and efficient digital platform that 
                serves citizens, empowers distributors, and streamlines administration.
              </p>
              <div className="flex items-center space-x-4 text-green-600">
                <CheckCircle className="w-6 h-6" />
                <span className="font-semibold">Digital India Initiative Partner</span>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <Globe className="w-16 h-16 text-blue-600 mb-6" />
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Vision for Digital Governance
              </h3>
              <p className="text-gray-600">
                Creating a future where every citizen can access government services 
                from anywhere, with complete transparency and minimal processing time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              The Challenge We Solve
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Traditional government documentation processes are plagued with inefficiencies
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <FileText className="w-8 h-8" />,
                title: "Manual Processes",
                issues: ["Physical form submission", "Document photocopying", "Cash payments"]
              },
              {
                icon: <RefreshCw className="w-8 h-8" />,
                title: "Time-Consuming",
                issues: ["Long waiting periods", "Multiple office visits", "No tracking"]
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Security Risks",
                issues: ["Document loss/damage", "Data misuse", "No digital records"]
              }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6">
                <div className="text-red-500 mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{item.title}</h3>
                <ul className="space-y-2">
                  {item.issues.map((issue, i) => (
                    <li key={i} className="text-gray-600 flex items-center">
                      <span className="w-2 h-2 bg-red-400 rounded-full mr-3"></span>
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Solution */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              The GO-DOSC Solution
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              A comprehensive digital platform transforming government document management
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Zap className="w-10 h-10" />,
                title: "Digital Automation",
                desc: "Complete online form submission and processing"
              },
              {
                icon: <Lock className="w-10 h-10" />,
                title: "Secure Platform",
                desc: "Encrypted document uploads and secure storage"
              },
              {
                icon: <Database className="w-10 h-10" />,
                title: "Real-time Tracking",
                desc: "Live application status and transparent updates"
              },
              {
                icon: <TrendingUp className="w-10 h-10" />,
                title: "Business Model",
                desc: "Sustainable revenue through service fees"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="text-blue-600">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role-Based System */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Role-Based Ecosystem
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Three interconnected roles creating a complete service ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                role: "Customer",
                color: "from-green-500 to-emerald-600",
                responsibilities: [
                  "Online document submission",
                  "Wallet-based payments",
                  "Real-time application tracking",
                  "Digital document upload"
                ]
              },
              {
                role: "Distributor",
                color: "from-orange-500 to-amber-600",
                responsibilities: [
                  "Customer onboarding",
                  "Referral commission",
                  "Network management",
                  "Reward withdrawal"
                ]
              },
              {
                role: "Admin",
                color: "from-purple-500 to-violet-600",
                responsibilities: [
                  "Document verification",
                  "User management",
                  "System configuration",
                  "Revenue oversight"
                ]
              }
            ].map((role, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${role.color}`}></div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">{role.role}</h3>
                  <ul className="space-y-4">
                    {role.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Technical Excellence
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Core Technologies</h3>
              <div className="space-y-6">
                {[
                  { tech: "Next.js", desc: "Server-side rendering & SEO optimization" },
                  { tech: "Node.js", desc: "Scalable backend with RESTful APIs" },
                  { tech: "MongoDB", desc: "Flexible NoSQL database for document storage" },
                  { tech: "Tailwind CSS", desc: "Responsive and modern UI design" }
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="bg-blue-100 text-blue-700 font-bold px-4 py-2 rounded-lg mr-4">
                      {item.tech}
                    </div>
                    <p className="text-gray-600 pt-2">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Security Features</h3>
              <div className="space-y-4">
                {[
                  "JWT-based Authentication",
                  "Role-Based Access Control",
                  "Encrypted Document Storage",
                  "Secure File Upload Validation",
                  "Transaction Security",
                  "Session Management"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <Shield className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact & Statistics */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Impact & Benefits</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: "90%", label: "Reduction in Processing Time" },
              { value: "100%", label: "Digital Transparency" },
              { value: "0", label: "Physical Visits Required" },
              { value: "24/7", label: "Service Availability" }
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold text-blue-300 mb-2">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gray-800 rounded-xl">
            <h3 className="text-2xl font-bold mb-6 text-center">Social Impact</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                "Supports Digital India Initiative",
                "Creates Distributor Employment",
                "Promotes E-Governance Adoption"
              ].map((impact, index) => (
                <div key={index} className="flex items-center">
                  <Users className="w-6 h-6 text-blue-400 mr-3" />
                  <span>{impact}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Business Model */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Sustainable Business Model
            </h2>
          </div>

          <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Revenue Streams</h3>
                <ul className="space-y-3">
                  {[
                    "PAN Application Fees",
                    "Insurance Submission Fees",
                    "Distributor Onboarding",
                    "Promotional Banner Space"
                  ].map((stream, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">{stream}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Growth Strategy</h3>
                <p className="text-gray-700 mb-4">
                  Scalable distributor network model with referral rewards system
                </p>
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm text-gray-500">Current Focus</div>
                  <div className="font-semibold text-gray-800">
                    PAN Cards & Insurance → Future: Aadhaar, Passport, More Services
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">The Future of Government Documentation</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            GO-DOSC represents a significant step towards modernizing government services, 
            making them more accessible, transparent, and efficient for every citizen.
          </p>
          <div className="inline-flex items-center space-x-2 bg-white text-blue-600 px-6 py-3 rounded-full font-semibold">
            <span>Digital India Initiative Partner</span>
          </div>
        </div>
      </section>
    </div>
    </>
   
  );
};

export default AboutUs;