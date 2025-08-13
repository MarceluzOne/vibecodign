import React from "react";
import { Target, Eye, Award, Users } from "lucide-react";
import { companyInfo } from "../data/mock";

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About {companyInfo.name}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {companyInfo.description}
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-emerald-100 rounded-xl">
                <Target className="text-emerald-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              {companyInfo.mission}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-cyan-100 rounded-xl">
                <Eye className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              {companyInfo.vision}
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {companyInfo.values.map((value, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="p-3 bg-gradient-to-br from-emerald-100 to-cyan-100 rounded-xl w-fit mx-auto mb-4">
                  <Award className="text-emerald-600" size={24} />
                </div>
                <h4 className="font-semibold text-gray-900 text-lg">{value}</h4>
              </div>
            ))}
          </div>
        </div>

        {/* Company Highlights */}
        <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-3xl p-12 text-white text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Users size={32} />
            <h3 className="text-3xl font-bold">Why Choose LYMTT?</h3>
          </div>
          <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed opacity-90">
            We combine technical expertise with creative design thinking to deliver solutions that not only work flawlessly but also provide exceptional user experiences.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold mb-2">{companyInfo.stats.projectsCompleted}</div>
              <div className="text-emerald-100">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">{companyInfo.stats.clientsSatisfied}</div>
              <div className="text-emerald-100">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">{companyInfo.stats.teamExperience}</div>
              <div className="text-emerald-100">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">{companyInfo.stats.technologiesMastered}</div>
              <div className="text-emerald-100">Technologies</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;