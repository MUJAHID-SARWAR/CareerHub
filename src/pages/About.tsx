import React from 'react';
import { Users, Target, Award, Globe, Heart, Lightbulb } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <div className="pt-8 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">CareerHub</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're passionate about connecting talented individuals with their dream careers. 
              Our platform bridges the gap between exceptional candidates and forward-thinking companies.
            </p>
          </div>

          {/* Mission Section */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-8 md:p-12 mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center mr-4">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
                </div>
                <p className="text-gray-700 text-lg mb-6">
                  To revolutionize the job search experience by creating meaningful connections 
                  between talented professionals and companies that value their skills and aspirations.
                </p>
                <p className="text-gray-600">
                  We believe that everyone deserves a career that not only pays the bills but 
                  also brings fulfillment and growth opportunities.
                </p>
              </div>
              <div className="relative space-y-6">
                <img 
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop" 
                  alt="Team meeting and collaboration" 
                  className="w-full rounded-2xl shadow-lg"
                />
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">50K+</div>
                      <div className="text-gray-600 text-sm">Jobs Posted</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-1">2K+</div>
                      <div className="text-gray-600 text-sm">Companies</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-indigo-600 mb-1">95%</div>
                      <div className="text-gray-600 text-sm">Success Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">100K+</div>
                      <div className="text-gray-600 text-sm">Happy Users</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg p-8 text-center group hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors">
                  <Heart className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Passion</h3>
                <p className="text-gray-600">
                  We're genuinely passionate about helping people find careers they love. 
                  Every success story fuels our dedication to excellence.
                </p>
              </div>
              
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg p-8 text-center group hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                  <Lightbulb className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Innovation</h3>
                <p className="text-gray-600">
                  We continuously evolve our platform with cutting-edge technology 
                  to provide the best job search experience possible.
                </p>
              </div>
              
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg p-8 text-center group hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-indigo-200 transition-colors">
                  <Users className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Community</h3>
                <p className="text-gray-600">
                  We build strong communities where professionals can connect, 
                  learn from each other, and grow together.
                </p>
              </div>
            </div>
          </div>

          {/* Story Section */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-8 md:p-12 mb-16">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Our Story</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 text-gray-700">
                  <p className="text-lg">
                    CareerHub was founded in 2020 with a simple yet powerful vision: to transform 
                    how people find meaningful work. Our founders, experienced professionals who had 
                    navigated their own career journeys, recognized the challenges faced by both 
                    job seekers and employers in today's dynamic market.
                  </p>
                  <p>
                    Starting as a small team of passionate individuals, we set out to create a 
                    platform that goes beyond traditional job boards. We wanted to build something 
                    that truly understands the human element of career development – the aspirations, 
                    the growth potential, and the cultural fit that makes a job more than just work.
                  </p>
                  <p>
                    Today, CareerHub has grown into a thriving platform that serves thousands of 
                    professionals and companies worldwide. We've facilitated countless success stories, 
                    from recent graduates landing their first roles to senior executives finding new 
                    challenges that reignite their passion.
                  </p>
                  <p>
                    Our journey continues as we innovate and expand, always keeping our core mission 
                    at the heart of everything we do: connecting great people with great opportunities.
                  </p>
                </div>
                <div className="space-y-4">
                  <img 
                    src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop" 
                    alt="Office workspace with modern design" 
                    className="w-full rounded-xl shadow-lg"
                  />
                  <img 
                    src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop" 
                    alt="Professional team discussion" 
                    className="w-full rounded-xl shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Why Choose CareerHub?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Global Reach</h3>
                <p className="text-gray-600 text-sm">Access opportunities from companies worldwide</p>
              </div>
              
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Quality First</h3>
                <p className="text-gray-600 text-sm">Curated job listings from verified employers</p>
              </div>
              
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg p-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Personal Touch</h3>
                <p className="text-gray-600 text-sm">Personalized recommendations and career guidance</p>
              </div>
              
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Results Driven</h3>
                <p className="text-gray-600 text-sm">Proven track record of successful placements</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;