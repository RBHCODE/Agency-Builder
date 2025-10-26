import React from 'react';
import { AwardIcon, UsersIcon, TrophyIcon, HeartIcon } from 'lucide-react';
const stats = [{
  icon: UsersIcon,
  value: '500+',
  label: 'Happy Clients'
}, {
  icon: TrophyIcon,
  value: '1000+',
  label: 'Projects Completed'
}, {
  icon: AwardIcon,
  value: '50+',
  label: 'Awards Won'
}, {
  icon: HeartIcon,
  value: '15+',
  label: 'Years Experience'
}];
export function About() {
  return <section className="w-full py-20 px-6 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About Our Agency
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              We are a team of passionate designers, developers, and strategists
              dedicated to creating exceptional digital experiences.
            </p>
            <p className="text-lg text-gray-400 mb-8">
              Since our founding, we have helped hundreds of businesses
              transform their digital presence and achieve their goals. Our
              approach combines creativity with technical excellence to deliver
              solutions that not only look great but perform exceptionally.
            </p>
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all">
              Learn More About Us
            </button>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => <div key={index} className="bg-slate-800 p-8 rounded-xl text-center">
                <stat.icon className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <div className="text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>)}
          </div>
        </div>
      </div>
    </section>;
}