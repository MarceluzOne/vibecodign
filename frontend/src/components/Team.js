import React from "react";
import { Linkedin, Github, MapPin, Mail } from "lucide-react";
import { teamMembers } from "../data/mock";

const Team = () => {
  return (
    <section id="team" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Meet Our Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our diverse team of experts brings together years of experience in software engineering, design, and product management to deliver exceptional results.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div 
              key={member.id}
              className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-[1.02] group"
            >
              {/* Profile Image */}
              <div className="relative mb-6">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-24 h-24 rounded-2xl object-cover mx-auto border-4 border-gray-100 group-hover:border-emerald-200 transition-colors duration-300"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full border-4 border-white"></div>
              </div>

              {/* Member Info */}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {member.name}
                </h3>
                <p className="text-emerald-600 font-semibold mb-4">
                  {member.shortRole}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {member.bio}
                </p>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Expertise:</h4>
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg text-sm font-medium border border-emerald-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="flex justify-center gap-4 pt-4 border-t border-gray-100">
                <a 
                  href={member.linkedin} 
                  className="p-2 bg-gray-100 rounded-lg hover:bg-emerald-100 hover:text-emerald-600 transition-colors duration-200"
                  aria-label={`${member.name} LinkedIn`}
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href={member.github} 
                  className="p-2 bg-gray-100 rounded-lg hover:bg-emerald-100 hover:text-emerald-600 transition-colors duration-200"
                  aria-label={`${member.name} GitHub`}
                >
                  <Github size={20} />
                </a>
                <a 
                  href={`mailto:${member.name.toLowerCase().replace(' ', '.')}@lymtt.dev`} 
                  className="p-2 bg-gray-100 rounded-lg hover:bg-emerald-100 hover:text-emerald-600 transition-colors duration-200"
                  aria-label={`Email ${member.name}`}
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Team CTA */}
        <div className="mt-16 text-center bg-white rounded-3xl p-12 shadow-lg border border-gray-100">
          <div className="flex items-center justify-center gap-4 mb-6">
            <MapPin className="text-emerald-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Join Our Team</h3>
          </div>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals who share our passion for creating exceptional software. 
            Ready to make an impact?
          </p>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transform hover:scale-105 transition-all duration-200 shadow-xl">
            View Open Positions
          </button>
        </div>
      </div>
    </section>
  );
};

export default Team;