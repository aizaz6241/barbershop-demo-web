import { Link } from 'react-router-dom';
import { Scissors, Users, Sparkles, Wind, Heart, Package } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Scissors,
      title: 'Premium Haircut',
      description: 'Expert consultation and precision cutting tailored to your style',
      price: 'AED 150',
      duration: '45 min',
      features: ['Style consultation', 'Wash & blow dry', 'Styling products'],
    },
    {
      icon: Users,
      title: 'Beard Trim & Styling',
      description: 'Professional beard grooming and shaping for the perfect look',
      price: 'AED 100',
      duration: '30 min',
      features: ['Hot towel treatment', 'Precise trimming', 'Beard oil application'],
    },
    {
      icon: Sparkles,
      title: 'Hair Styling',
      description: 'Premium styling for special occasions and events',
      price: 'AED 120',
      duration: '40 min',
      features: ['Custom styling', 'Premium products', 'Styling tips'],
    },
    {
      icon: Wind,
      title: 'Royal Shave',
      description: 'Traditional hot towel shave experience with premium care',
      price: 'AED 130',
      duration: '35 min',
      features: ['Hot towel prep', 'Straight razor shave', 'Aftershave treatment'],
    },
    {
      icon: Heart,
      title: 'Facial Treatment',
      description: 'Rejuvenating facial treatment for healthy, glowing skin',
      price: 'AED 180',
      duration: '60 min',
      features: ['Deep cleansing', 'Face massage', 'Moisturizing'],
    },
    {
      icon: Package,
      title: 'Complete Grooming Package',
      description: 'Full grooming experience combining our best services',
      price: 'AED 400',
      duration: '120 min',
      features: ['Haircut & styling', 'Beard grooming', 'Facial treatment', 'Royal shave'],
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 bg-gradient-to-br from-gray-900 to-charcoal-900 dark:from-black dark:to-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
            Our <span className="text-gold-400">Services</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience premium grooming services designed for the modern gentleman
          </p>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-gray-50 dark:bg-charcoal-800 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-transparent hover:border-gold-500"
                >
                  <div className="w-16 h-16 bg-gold-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gold-500 transition-colors">
                    <Icon className="w-8 h-8 text-gold-500 group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-3">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 mb-6">{service.description}</p>

                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-bold text-gold-500">{service.price}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {service.duration}
                    </span>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center text-sm text-gray-600 dark:text-gray-400"
                      >
                        <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/booking"
                    className="block w-full text-center py-3 bg-gold-500 text-white rounded-lg font-semibold hover:bg-gold-600 transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-6">
            Not Sure Which Service to Choose?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Our expert team is here to help you select the perfect grooming experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-8 py-3 bg-gold-500 text-white rounded-lg font-semibold hover:bg-gold-600 transition-colors"
            >
              Contact Us
            </Link>
            <a
              href="https://wa.me/971501234567"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
