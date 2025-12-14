import { Link } from 'react-router-dom';
import { Scissors, Award, Clock, Shield, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-charcoal-900 to-black dark:from-black dark:via-charcoal-900 dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg')] bg-cover bg-center opacity-20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 animate-fade-in">
            Premium Grooming
            <br />
            <span className="text-gold-400">Experience in Dubai</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Professional haircuts, beard styling & luxury grooming for modern men
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/booking"
              className="px-8 py-4 bg-gold-500 text-white rounded-lg font-semibold text-lg hover:bg-gold-600 transition-all hover:shadow-2xl hover:scale-105 flex items-center space-x-2"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="https://wa.me/971501234567"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-green-500 text-white rounded-lg font-semibold text-lg hover:bg-green-600 transition-all hover:shadow-2xl hover:scale-105"
            >
              WhatsApp Now
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gold-400 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-gold-400 rounded-full" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
              Why Choose <span className="text-gold-500">EliteCuts</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Experience excellence in every detail
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gold-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-gold-500 transition-colors">
                <Award className="w-10 h-10 text-gold-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Expert Barbers</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Highly skilled professionals with years of experience
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gold-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-gold-500 transition-colors">
                <Scissors className="w-10 h-10 text-gold-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Premium Tools</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Top-quality equipment for the perfect cut
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gold-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-gold-500 transition-colors">
                <Shield className="w-10 h-10 text-gold-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Hygiene First</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Impeccable cleanliness and sterilization standards
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gold-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-gold-500 transition-colors">
                <Clock className="w-10 h-10 text-gold-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Flexible Hours</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Open daily to fit your busy schedule
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
                Luxury Grooming in the Heart of Dubai
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                At EliteCuts, we believe grooming is an art form. Our master barbers combine
                traditional techniques with modern styles to deliver an unparalleled experience.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                From classic cuts to contemporary fades, we ensure every client leaves looking
                and feeling their absolute best.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center space-x-2 text-gold-500 font-semibold hover:text-gold-600 transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg"
                alt="Barber at work"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-gold-500 to-gold-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Ready for a Premium Experience?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Book your appointment today and discover the difference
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

export default Home;
