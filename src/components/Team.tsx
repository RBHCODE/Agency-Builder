import React from 'react';
import { LinkedinIcon, TwitterIcon, GithubIcon } from 'lucide-react';
const team = [{
  name: 'Sarah Johnson',
  role: 'CEO & Founder',
  image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400'
}, {
  name: 'Michael Chen',
  role: 'Creative Director',
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
}, {
  name: 'Emily Rodriguez',
  role: 'Lead Developer',
  image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'
}, {
  name: 'David Kim',
  role: 'UX Designer',
  image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400'
}];
export function Team() {
  return <section className="w-full py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Meet Our Team
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The talented people behind our success
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
              <img src={member.image} alt={member.name} className="w-full h-80 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-gray-600 mb-4">{member.role}</p>
                <div className="flex gap-3">
                  <LinkedinIcon className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer transition-colors" />
                  <TwitterIcon className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer transition-colors" />
                  <GithubIcon className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer transition-colors" />
                </div>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
}