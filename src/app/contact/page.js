"use client";
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from "lucide-react";
import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  HelpCircle,
  Send,
  User,
  Building,
  Globe,
  Shield,
  CheckCircle,
  ArrowRight,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Headphones,
  FileText
} from 'lucide-react';

const ContactPage = () => {
    const [isOpen, setIsOpen] = useState(false);
  const contactInfo = [
    {
      icon: <Phone className="w-8 h-8" />,
      title: "Phone Support",
      details: [
        "Customer Support: 1800-XXX-XXXX",
        "Technical Support: 1800-XXX-XXXX",
        "Distributor Support: 1800-XXX-XXXX"
      ],
      timings: "Mon-Sat: 9:00 AM - 8:00 PM",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Email Support",
      details: [
        "General Inquiries: info@godosc.com",
        "Support: support@godosc.com",
        "Business: partners@godosc.com",
        "Technical: tech@godosc.com"
      ],
      response: "Response within 4-6 hours",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Office Locations",
      details: [
        "Head Office: Plot No. 45, Sector 18, Gurugram, Haryana 122015",
        "Branch Office: 2nd Floor, ABC Plaza, Mumbai, Maharashtra 400001",
        "Branch Office: Tech Park, Whitefield, Bangalore, Karnataka 560066"
      ],
      hours: "Mon-Fri: 10:00 AM - 6:00 PM",
      color: "from-purple-500 to-pink-500"
    }
  ];

  const supportOptions = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Live Chat",
      description: "Chat with our support team in real-time",
      availability: "Available 24/7",
      buttonText: "Start Chat",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <HelpCircle className="w-6 h-6" />,
      title: "FAQ & Help Center",
      description: "Find answers to common questions",
      availability: "Self-service",
      buttonText: "Browse FAQs",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: <Headphones className="w-6 h-6" />,
      title: "Callback Request",
      description: "Request a callback from our team",
      availability: "Within 30 minutes",
      buttonText: "Request Callback",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Documentation",
      description: "User guides and tutorials",
      availability: "Downloadable",
      buttonText: "View Guides",
      color: "bg-orange-100 text-orange-600"
    }
  ];

  const departments = [
    {
      name: "Customer Support",
      description: "Account, application, and service queries",
      contact: "support@godosc.com",
      phone: "Ext. 101"
    },
    {
      name: "Technical Support",
      description: "Technical issues, bugs, platform problems",
      contact: "tech@godosc.com",
      phone: "Ext. 102"
    },
    {
      name: "Business & Partnerships",
      description: "Distributor program, corporate accounts",
      contact: "partners@godosc.com",
      phone: "Ext. 103"
    },
    {
      name: "Document Verification",
      description: "Application verification and status",
      contact: "verification@godosc.com",
      phone: "Ext. 104"
    },
    {
      name: "Billing & Payments",
      description: "Wallet, transactions, refunds",
      contact: "billing@godosc.com",
      phone: "Ext. 105"
    },
    {
      name: "Complaints & Grievances",
      description: "Escalations and formal complaints",
      contact: "grievance@godosc.com",
      phone: "Ext. 106"
    }
  ];

  const socialMedia = [
    {
      name: "Facebook",
      icon: <Facebook className="w-6 h-6" />,
      handle: "@godoscofficial",
      color: "bg-blue-600"
    },
    {
      name: "Twitter",
      icon: <Twitter className="w-6 h-6" />,
      handle: "@godosc_support",
      color: "bg-sky-500"
    },
    {
      name: "LinkedIn",
      icon: <Linkedin className="w-6 h-6" />,
      handle: "go-dosc",
      color: "bg-blue-700"
    },
    {
      name: "Instagram",
      icon: <Instagram className="w-6 h-6" />,
      handle: "@godosc_india",
      color: "bg-pink-600"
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
              Contact Us
            </h1>
            <p className="text-xl mb-8">
              We're here to help! Reach out to our support team for any queries about 
              PAN cards, insurance services, or our platform.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>24/7 Support Available</span>
              </div>
              <div className="flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                <span>Secure Communication</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Get In Touch
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Multiple ways to connect with our support team. Choose what works best for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                <div className={`h-2 bg-gradient-to-r ${info.color}`}></div>
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${info.color} text-white mr-4`}>
                      {info.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">{info.title}</h3>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    {info.details.map((detail, i) => (
                      <div key={i} className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <p className="text-gray-700">{detail}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm">{info.timings || info.response || info.hours}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Support Options */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
              Quick Support Options
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {supportOptions.map((option, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                  <div className="flex items-center mb-4">
                    <div className={`p-2 rounded-lg ${option.color} mr-3`}>
                      {option.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">{option.title}</h4>
                      <span className="text-xs text-gray-500">{option.availability}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{option.description}</p>
                  <button className={`w-full py-2 rounded-lg font-medium text-center transition ${
                    option.color.includes('blue') ? 'bg-blue-50 text-blue-600 hover:bg-blue-100' :
                    option.color.includes('green') ? 'bg-green-50 text-green-600 hover:bg-green-100' :
                    option.color.includes('purple') ? 'bg-purple-50 text-purple-600 hover:bg-purple-100' :
                    'bg-orange-50 text-orange-600 hover:bg-orange-100'
                  }`}>
                    {option.buttonText}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="md:flex">
                {/* Form Side */}
                <div className="md:w-2/3 p-8 md:p-12">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    Send us a Message
                  </h3>
                  <p className="text-gray-600 mb-8">
                    Fill out the form below and we'll get back to you within 4 hours.
                  </p>
                  
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-2" />
                            Full Name *
                          </div>
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                          placeholder="Enter your full name"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center">
                            <Mail className="w-4 h-4 mr-2" />
                            Email Address *
                          </div>
                        </label>
                        <input
                          type="email"
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                          placeholder="Enter your email"
                        />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center">
                            <Phone className="w-4 h-4 mr-2" />
                            Phone Number *
                          </div>
                        </label>
                        <input
                          type="tel"
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                          placeholder="Enter your phone number"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center">
                            <Building className="w-4 h-4 mr-2" />
                            Department *
                          </div>
                        </label>
                        <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition">
                          <option value="">Select department</option>
                          <option value="support">Customer Support</option>
                          <option value="technical">Technical Support</option>
                          <option value="business">Business & Partnerships</option>
                          <option value="billing">Billing & Payments</option>
                          <option value="verification">Document Verification</option>
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        placeholder="Enter subject"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        rows="5"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        placeholder="Describe your query in detail..."
                      ></textarea>
                    </div>
                    
                    <div>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-2" />
                        <span className="text-sm text-gray-700">
                          I agree to the terms and conditions and privacy policy
                        </span>
                      </label>
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition flex items-center justify-center"
                    >
                      Send Message <Send className="ml-2 w-5 h-5" />
                    </button>
                  </form>
                </div>
                
                {/* Info Side */}
                <div className="md:w-1/3 bg-gradient-to-b from-blue-600 to-indigo-700 text-white p-8 md:p-12">
                  <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                  
                  <div className="space-y-6 mb-8">
                    <div className="flex items-start">
                      <Phone className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">Call Us</p>
                        <p className="text-blue-100">1800-XXX-XXXX</p>
                        <p className="text-sm text-blue-200">Toll-free</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Mail className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">Email Us</p>
                        <p className="text-blue-100">support@godosc.com</p>
                        <p className="text-sm text-blue-200">Response in 4-6 hours</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Globe className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">Visit Website</p>
                        <p className="text-blue-100">www.godosc.com</p>
                        <p className="text-sm text-blue-200">Live chat available</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-t border-blue-500 pt-6">
                    <h4 className="font-bold mb-4">Emergency Contact</h4>
                    <p className="text-blue-100 mb-2">For critical issues only</p>
                    <p className="text-xl font-bold">+91-XXXXXXXXXX</p>
                    <p className="text-sm text-blue-200">Available 24/7</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Contact */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Contact by Department
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Reach out to the specific team for faster resolution
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition">
                <h4 className="text-lg font-bold text-gray-800 mb-3">{dept.name}</h4>
                <p className="text-gray-600 text-sm mb-4">{dept.description}</p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 text-blue-500 mr-2" />
                    <span className="text-sm text-gray-700">{dept.contact}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 text-green-500 mr-2" />
                    <span className="text-sm text-gray-700">Ext: {dept.phone}</span>
                  </div>
                </div>
                <button className="mt-6 w-full py-2 bg-blue-50 text-blue-600 rounded-lg font-medium hover:bg-blue-100 transition">
                  Contact {dept.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media & Map */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Social Media */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Connect With Us
              </h3>
              <p className="text-gray-600 mb-8">
                Follow us on social media for updates, tips, and announcements about 
                government document services.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {socialMedia.map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className="flex items-center p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition"
                  >
                    <div className={`p-3 rounded-lg ${social.color} text-white mr-4`}>
                      {social.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{social.name}</p>
                      <p className="text-sm text-gray-600">{social.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
              
              <div className="mt-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-3">Newsletter Subscription</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Get updates on new services, offers, and government scheme announcements.
                </p>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-r-lg font-medium hover:bg-blue-700 transition">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
            
            {/* Office Map & Hours */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Visit Our Office
              </h3>
              
              {/* Map Placeholder */}
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl h-64 mb-6 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-700 font-semibold">Head Office Location</p>
                  <p className="text-gray-600 text-sm">Gurugram, Haryana</p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h4 className="font-bold text-gray-800 mb-4">Business Hours</h4>
                <div className="space-y-3">
                  {[
                    { day: "Monday - Friday", time: "9:00 AM - 8:00 PM", status: "Open" },
                    { day: "Saturday", time: "10:00 AM - 6:00 PM", status: "Open" },
                    { day: "Sunday", time: "Emergency Only", status: "Limited" }
                  ].map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <div>
                        <p className="font-medium text-gray-800">{schedule.day}</p>
                        <p className="text-sm text-gray-600">{schedule.time}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        schedule.status === 'Open' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {schedule.status}
                      </span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h5 className="font-bold text-gray-800 mb-2">Public Holidays</h5>
                  <p className="text-sm text-gray-600">
                    Our offices remain closed on national holidays. Emergency support is 
                    available via phone and email.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-6">
              Still Have Questions?
            </h3>
            <p className="text-xl mb-8">
              Check our comprehensive FAQ section for quick answers to common queries
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link 
                href="#" 
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition flex items-center"
              >
                Browse FAQs <ArrowRight className="ml-2 w-6 h-6" />
              </Link>
              <Link 
                href="#" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition"
              >
                Visit Help Center
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg shadow-xl p-4 max-w-sm">
          <div className="flex items-center">
            <Headphones className="w-6 h-6 mr-3" />
            <div>
              <p className="font-bold">Emergency Support</p>
              <p className="text-sm opacity-90">24/7 Available</p>
            </div>
          </div>
          <p className="text-lg font-bold mt-2">+91-XXXXXXXXXX</p>
          <button className="mt-3 w-full bg-white text-red-600 py-2 rounded-lg font-semibold hover:bg-red-50 transition">
            Call Now
          </button>
        </div>
      </div>
    </div>
    
    </>
  );
};

export default ContactPage;