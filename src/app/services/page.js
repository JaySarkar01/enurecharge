"use client";
import React, { use } from 'react';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from "lucide-react";
import { 
  CreditCard, 
  Shield, 
  FileCheck, 
  Clock, 
  Upload, 
  DollarSign,
  Users,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  FileText,
  Home,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Download,
  Eye
} from 'lucide-react';

const ServicesPage = () => {
    const [isOpen, setIsOpen] = useState(false);
  const services = [
    {
      id: 1,
      icon: <CreditCard className="w-12 h-12" />,
      title: "PAN Card Services",
      description: "Apply for new PAN card or make changes to existing PAN card through our secure online platform.",
      category: "Documentation",
      color: "from-blue-500 to-blue-600",
      features: [
        "New PAN Application",
        "PAN Correction/Update",
        "Reprint of PAN Card",
        "Fast Processing",
        "Digital Delivery Option"
      ],
      documentsRequired: [
        "Aadhaar Card",
        "Passport Size Photo",
        "Identity Proof",
        "Address Proof"
      ],
      processingTime: "7-10 Working Days",
      price: "₹299 onwards",
      popular: true
    },
    {
      id: 2,
      icon: <Shield className="w-12 h-12" />,
      title: "Insurance Services",
      description: "Comprehensive insurance solutions including life, health, and vehicle insurance applications.",
      category: "Insurance",
      color: "from-green-500 to-green-600",
      features: [
        "Life Insurance",
        "Health Insurance",
        "Vehicle Insurance",
        "Policy Renewal",
        "Claim Assistance"
      ],
      documentsRequired: [
        "Age Proof",
        "Medical Reports",
        "Income Proof",
        "Existing Policy Details"
      ],
      processingTime: "24-48 Hours",
      price: "Commission Free",
      popular: true
    },
    {
      id: 3,
      icon: <FileCheck className="w-12 h-12" />,
      title: "Document Verification",
      description: "Professional verification and attestation of various government and legal documents.",
      category: "Verification",
      color: "from-purple-500 to-purple-600",
      features: [
        "Document Attestation",
        "Background Verification",
        "Legal Document Check",
        "Educational Certificate Verification"
      ],
      documentsRequired: [
        "Original Documents",
        "Identity Proof",
        "Supporting Documents"
      ],
      processingTime: "3-5 Working Days",
      price: "₹199 onwards"
    },
    {
      id: 4,
      icon: <Users className="w-12 h-12" />,
      title: "Distributor Program",
      description: "Become a certified distributor and earn commissions by referring customers to our platform.",
      category: "Business",
      color: "from-orange-500 to-orange-600",
      features: [
        "High Commission Rates",
        "Real-time Tracking",
        "Marketing Support",
        "Regular Payouts",
        "Business Tools"
      ],
      requirements: [
        "Basic Digital Knowledge",
        "Valid ID Proof",
        "Bank Account",
        "Minimum Age: 21"
      ],
      earningPotential: "Up to ₹15,000/month",
      registrationFee: "₹999 (One-time)"
    },
    {
      id: 5,
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Bulk Applications",
      description: "Special services for organizations and companies requiring bulk document processing.",
      category: "Corporate",
      color: "from-red-500 to-red-600",
      features: [
        "Bulk PAN Applications",
        "Corporate Insurance",
        "Employee Verification",
        "Dedicated Support",
        "Special Discounts"
      ],
      minQuantity: "10+ Applications",
      discount: "Up to 20%",
      contactRequired: true
    },
    {
      id: 6,
      icon: <FileText className="w-12 h-12" />,
      title: "Document Digitalization",
      description: "Convert your physical documents into secure digital copies with legal validity.",
      category: "Digital",
      color: "from-indigo-500 to-indigo-600",
      features: [
        "Secure Scanning",
        "Cloud Storage",
        "Digital Signatures",
        "Access Control",
        "Backup Services"
      ],
      pricePerDocument: "₹49/document",
      storageIncluded: "5GB Free"
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: "Register & Login",
      description: "Create your account or login to existing account",
      icon: "👤"
    },
    {
      step: 2,
      title: "Recharge Wallet",
      description: "Add funds to your digital wallet",
      icon: "💰"
    },
    {
      step: 3,
      title: "Select Service",
      description: "Choose from our range of services",
      icon: "📋"
    },
    {
      step: 4,
      title: "Upload Documents",
      description: "Securely upload required documents",
      icon: "📤"
    },
    {
      step: 5,
      title: "Submit & Track",
      description: "Submit application and track real-time status",
      icon: "📊"
    },
    {
      step: 6,
      title: "Get Approval",
      description: "Receive approval and digital documents",
      icon: "✅"
    }
  ];

  const benefits = [
    {
      title: "100% Online Process",
      description: "No need to visit any office. Complete everything from home.",
      icon: <Home className="w-8 h-8" />
    },
    {
      title: "Secure Document Handling",
      description: "Encrypted uploads and secure storage for all your documents.",
      icon: <Shield className="w-8 h-8" />
    },
    {
      title: "Real-time Tracking",
      description: "Track your application status 24/7 with live updates.",
      icon: <Eye className="w-8 h-8" />
    },
    {
      title: "Fast Processing",
      description: "Significantly faster than traditional offline methods.",
      icon: <Clock className="w-8 h-8" />
    },
    {
      title: "Transparent Pricing",
      description: "No hidden charges. All fees clearly mentioned upfront.",
      icon: <DollarSign className="w-8 h-8" />
    },
    {
      title: "Expert Support",
      description: "Dedicated customer support for any assistance needed.",
      icon: <Phone className="w-8 h-8" />
    }
  ];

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
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl mb-8">
              Comprehensive digital solutions for all your government document needs. 
              Fast, secure, and completely online.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/signup" 
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition flex items-center"
              >
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link 
                href="/about" 
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition"
              >
                How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Service Portfolio
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From PAN cards to insurance and document verification, we provide end-to-end 
              digital solutions for all government documentation needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div 
                key={service.id} 
                className={`bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300 ${
                  service.popular ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                {service.popular && (
                  <div className="bg-blue-500 text-white text-sm font-bold px-4 py-1 text-center">
                    MOST POPULAR
                  </div>
                )}
                
                <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-gray-100 to-white">
                      <div className={service.color.replace('from-', 'text-').split(' ')[0]}>
                        {service.icon}
                      </div>
                    </div>
                    <span className="text-sm font-semibold px-3 py-1 rounded-full bg-gray-100 text-gray-800">
                      {service.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-700 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                          <span className="text-sm text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between items-center mb-4">
                      {service.price && (
                        <div>
                          <span className="text-sm text-gray-500">Starting at</span>
                          <div className="text-2xl font-bold text-gray-800">{service.price}</div>
                        </div>
                      )}
                      {service.processingTime && (
                        <div className="text-right">
                          <span className="text-sm text-gray-500">Processing</span>
                          <div className="font-semibold text-gray-800">{service.processingTime}</div>
                        </div>
                      )}
                    </div>
                    
                    <Link 
                      href={`/`}
                      className={`w-full py-3 rounded-lg font-semibold text-center block transition ${
                        service.popular 
                          ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700'
                          : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                      }`}
                    >
                      Cooming Soon
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              How It Works
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Simple 6-step process from registration to document delivery
            </p>
          </div>
          
          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-blue-200"></div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8">
              {processSteps.map((step, index) => (
                <div key={step.step} className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-full bg-white border-4 border-blue-500 flex items-center justify-center mb-4 relative z-10">
                      <span className="text-3xl">{step.icon}</span>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {step.step}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                  
                  {/* Arrow for mobile */}
                  {index < processSteps.length - 1 && (
                    <div className="lg:hidden flex justify-center mt-4">
                      <ArrowRight className="w-6 h-6 text-blue-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Why Choose GO-DOSC?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience the advantages of digital document management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
                <div className="text-blue-500 mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Online vs Traditional
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              See how much time and effort you save with our digital platform
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="grid md:grid-cols-2 divide-x divide-gray-200">
                <div className="p-8">
                  <div className="text-center mb-6">
                    <div className="inline-block px-4 py-2 bg-red-100 text-red-600 rounded-full font-semibold mb-4">
                      Traditional Method
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Offline Process</h3>
                  </div>
                  
                  <ul className="space-y-4">
                    {[
                      "Multiple office visits required",
                      "Long waiting queues",
                      "Physical form filling",
                      "Photocopy submission",
                      "Cash payments only",
                      "No status tracking",
                      "Risk of document loss",
                      "2-4 weeks processing"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-6 h-6 rounded-full bg-red-100 text-red-500 flex items-center justify-center mr-3 flex-shrink-0">
                          ✕
                        </div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="p-8">
                  <div className="text-center mb-6">
                    <div className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full font-semibold mb-4">
                      GO-DOSC Platform
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Online Process</h3>
                  </div>
                  
                  <ul className="space-y-4">
                    {[
                      "Zero physical visits",
                      "24/7 online access",
                      "Digital form submission",
                      "Secure document upload",
                      "Wallet payment system",
                      "Real-time tracking",
                      "Encrypted document storage",
                      "7-10 days processing"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-6 h-6 rounded-full bg-green-100 text-green-500 flex items-center justify-center mr-3 flex-shrink-0">
                          ✓
                        </div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="bg-blue-50 p-6 text-center border-t border-gray-200">
                <p className="text-lg font-semibold text-gray-800">
                  Save up to 90% time and eliminate all physical hassles with our digital platform
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find answers to common questions about our services
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {[
                {
                  q: "Is my document data secure with GO-DOSC?",
                  a: "Yes, we use enterprise-grade encryption for all document uploads and storage. Your data is protected with multiple security layers and accessed only by authorized personnel."
                },
                {
                  q: "How long does PAN card processing take?",
                  a: "Typically 7-10 working days for new PAN applications. You can track real-time status in your dashboard."
                },
                {
                  q: "What payment methods do you accept?",
                  a: "We accept UPI, credit/debit cards, net banking, and wallet payments. All transactions are secure and encrypted."
                },
                {
                  q: "Can I track my application status?",
                  a: "Yes, you can track real-time status 24/7 through your dashboard. You'll also receive SMS and email notifications at each stage."
                },
                {
                  q: "What if my application gets rejected?",
                  a: "We provide clear reasons for rejection and guide you through the correction process. Reapplication fees are significantly reduced."
                },
                {
                  q: "How do I become a distributor?",
                  a: "Register for our distributor program, complete verification, and start referring customers. Earn commissions on every successful application."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <details className="group">
                    <summary className="list-none p-6 cursor-pointer flex justify-between items-center">
                      <span className="text-lg font-semibold text-gray-800">{faq.q}</span>
                      <span className="text-blue-500 group-open:hidden">+</span>
                      <span className="text-blue-500 hidden group-open:inline">−</span>
                    </summary>
                    <div className="px-6 pb-6 text-gray-600">
                      {faq.a}
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have streamlined their document processing with GO-DOSC
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link 
              href="/signup" 
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition flex items-center"
            >
              Create Free Account <ArrowRight className="ml-2 w-6 h-6" />
            </Link>
            <Link 
              href="/contact" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition"
            >
              Contact Sales
            </Link>
          </div>
          <p className="mt-8 text-blue-100">
            Need help? Call us at <span className="font-bold">1800-XXX-XXXX</span> or email <span className="font-bold">support@godosc.com</span>
          </p>
        </div>
      </section>
    </div>
    </>
    
  );
};

export default ServicesPage;