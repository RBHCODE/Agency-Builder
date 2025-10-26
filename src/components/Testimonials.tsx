import React from 'react';
import { StarIcon } from 'lucide-react';
const testimonials = [{
  name: 'John Anderson',
  role: 'CEO, TechStart Inc',
  content: 'Working with this agency transformed our digital presence. Their attention to detail and creative solutions exceeded our expectations.',
  image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400'
}, {
  name: 'Lisa Martinez',
  role: 'Marketing Director, GrowthCo',
  content: 'The team delivered an outstanding product on time and within budget. Their expertise in both design and development is impressive.',
  image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400'
}, {
  name: 'Robert Taylor',
  role: 'Founder, InnovateLab',
  content: 'From concept to launch, they guided us through every step. The result was a beautiful, functional product that our users love.',
  image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400'
}];
export function Testimonials() {
  return <section className="w-full py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => <div key={index} className="bg-gray-50 p-8 rounded-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="font-bold text-slate-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
}