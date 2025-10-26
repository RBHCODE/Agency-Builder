import React, { useState } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon } from 'lucide-react';
export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };
  return <section className="w-full py-20 px-6 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ready to start your next project? Let's talk
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MailIcon className="w-6 h-6 text-blue-400 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Email</div>
                  <div className="text-gray-400">hello@agency.com</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <PhoneIcon className="w-6 h-6 text-blue-400 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Phone</div>
                  <div className="text-gray-400">+1 (555) 123-4567</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPinIcon className="w-6 h-6 text-blue-400 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Address</div>
                  <div className="text-gray-400">
                    123 Innovation Street
                    <br />
                    San Francisco, CA 94102
                  </div>
                </div>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Name</label>
              <input type="text" value={formData.name} onChange={e => setFormData({
              ...formData,
              name: e.target.value
            })} className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-blue-500 focus:outline-none transition-colors" required />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input type="email" value={formData.email} onChange={e => setFormData({
              ...formData,
              email: e.target.value
            })} className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-blue-500 focus:outline-none transition-colors" required />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">
                Message
              </label>
              <textarea value={formData.message} onChange={e => setFormData({
              ...formData,
              message: e.target.value
            })} rows={5} className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-blue-500 focus:outline-none transition-colors resize-none" required />
            </div>
            <button type="submit" className="w-full px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>;
}