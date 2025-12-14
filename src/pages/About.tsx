import { Award, Heart, Shield, Target, Users, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for perfection in every cut, every shave, every service we provide.',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Our barbers are passionate artists who love what they do and it shows in their work.',
    },
    {
      icon: Shield,
      title: 'Hygiene',
      description: 'We maintain the highest standards of cleanliness and sterilization for your safety.',
    },
    {
      icon: Target,
      title: 'Precision',
      description: 'Attention to detail and precision in every stroke ensures the perfect result.',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 bg-gradient-to-br from-gray-900 to-charcoal-900 dark:from-black dark:to-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
            About <span className="text-gold-400">EliteCuts</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Where tradition meets modern luxury in the heart of Dubai
          </p>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 md:h-full rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg"
                alt="Modern barber shop interior"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-gray-600 dark:text-gray-400">
                <p>
                  Founded in the heart of Dubai, EliteCuts was born from a vision to revolutionize
                  the traditional barbering experience. We combine time-honored techniques with
                  contemporary styling to create a unique grooming sanctuary for modern gentlemen.
                </p>
                <p>
                  Our master barbers bring decades of combined experience, having trained in the
                  finest establishments across Europe and the Middle East. Each member of our team
                  is not just a barber, but an artist dedicated to their craft.
                </p>
                <p>
                  We believe that grooming is more than just a service. It's an experience, a
                  ritual, a moment of self-care in your busy day. That's why we've created a space
                  that embodies luxury, comfort, and professionalism.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-charcoal-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
                >
                  <div className="w-16 h-16 bg-gold-500/10 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-gold-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
                Why Choose Us?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gold-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      Expert Team
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Our barbers are certified professionals with extensive international
                      training and experience.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gold-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      Premium Products
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      We use only the finest grooming products from leading international brands.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gold-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      Impeccable Hygiene
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      All tools are thoroughly sterilized, and we maintain the highest cleanliness
                      standards.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-96 md:h-full rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1319461/pexels-photo-1319461.jpeg"
                alt="Professional barber tools"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-gold-500 to-gold-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Experience the Difference
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join hundreds of satisfied clients who trust us with their grooming needs
          </p>
          <Link
            to="/booking"
            className="inline-block px-10 py-4 bg-white text-gold-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all hover:shadow-2xl hover:scale-105"
          >
            Book Your Appointment
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
