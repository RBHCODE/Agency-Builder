import React from 'react';
import { LinkedinIcon, TwitterIcon, GithubIcon, InstagramIcon } from 'lucide-react';
export function Footer() {
  return <footer className="w-full bg-slate-950 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Agency</h3>
            <p className="text-gray-400">
              Creating digital experiences that matter.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white cursor-pointer transition-colors">
                Web Development
              </li>
              <li className="hover:text-white cursor-pointer transition-colors">
                UI/UX Design
              </li>
              <li className="hover:text-white cursor-pointer transition-colors">
                Mobile Apps
              </li>
              <li className="hover:text-white cursor-pointer transition-colors">
                Consulting
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white cursor-pointer transition-colors">
                About Us
              </li>
              <li className="hover:text-white cursor-pointer transition-colors">
                Our Team
              </li>
              <li className="hover:text-white cursor-pointer transition-colors">
                Careers
              </li>
              <li className="hover:text-white cursor-pointer transition-colors">
                Contact
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <LinkedinIcon className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <TwitterIcon className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <GithubIcon className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <InstagramIcon className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-gray-400">
          <p>© 2024 Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>;
}