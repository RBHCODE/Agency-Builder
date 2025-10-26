import React from 'react';
import { CodeIcon, PaletteIcon, RocketIcon, SmartphoneIcon, TrendingUpIcon, UsersIcon } from 'lucide-react';
const services = [{
  icon: CodeIcon,
  title: 'Web Development',
  description: 'Custom web applications built with modern technologies and best practices'
}, {
  icon: PaletteIcon,
  title: 'UI/UX Design',
  description: 'Beautiful, intuitive interfaces that users love to interact with'
}, {
  icon: SmartphoneIcon,
  title: 'Mobile Apps',
  description: 'Native and cross-platform mobile applications for iOS and Android'
}, {
  icon: TrendingUpIcon,
  title: 'Digital Marketing',
  description: 'Strategic campaigns that drive growth and engagement'
}, {
  icon: RocketIcon,
  title: 'Product Strategy',
  description: 'End-to-end product development from concept to launch'
}, {
  icon: UsersIcon,
  title: 'Consulting',
  description: 'Expert guidance to help your business thrive in the digital age'
}];
export function Services() {
  return <section className="w-full py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions to bring your digital vision to life
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <service.icon className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>)}
        </div>
      </div>
    </section>;
}