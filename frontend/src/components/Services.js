import React from "react";
import { Code, Shield, Palette, Target, ArrowRight, CheckCircle } from "lucide-react";
import { services } from "../data/mock";

const Services = () => {
  const iconMap = {
    Code: Code,
    Shield: Shield,
    Palette: Palette,
    Target: Target
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive software solutions tailored to drive your business forward. From concept to deployment, we've got you covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div 
                key={service.id}
                className="group bg-gray-50 rounded-3xl p-8 hover:bg-white hover:shadow-xl border border-gray-100 transition-all duration-300 hover:transform hover:scale-[1.02]"
              >
                {/* Service Header */}
                <div className="flex items-start gap-6 mb-6">
                  <div className="p-4 bg-gradient-to-br from-emerald-100 to-cyan-100 rounded-2xl group-hover:from-emerald-600 group-hover:to-cyan-600 transition-all duration-300">
                    <IconComponent 
                      size={32} 
                      className="text-emerald-600 group-hover:text-white transition-colors duration-300" 
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <CheckCircle size={18} className="text-emerald-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button 
                  onClick={scrollToContact}
                  className="w-full bg-transparent border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 group-hover:border-emerald-700 group-hover:bg-emerald-700"
                >
                  Learn More
                  <ArrowRight size={18} />
                </button>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-gray-900 to-emerald-900 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Ideas into Reality?
          </h3>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss your project and create something amazing together. Our team is ready to bring your vision to life.
          </p>
          <button 
            onClick={scrollToContact}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center gap-2 mx-auto transform hover:scale-105 transition-all duration-200 shadow-xl"
          >
            Start Your Project
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;