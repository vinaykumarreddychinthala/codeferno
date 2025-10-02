import { features } from '../data/featuresData';

const Features = () => {
  return (
    <section
      id="features"
      className="py-24 transition-colors duration-300 bg-[#F0ECE2] dark:bg-gradient-to-b dark:from-crypto-blue dark:to-[#12141C]"
    >
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white transition-colors duration-300">
            What Makes Us Better
          </h2>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
            These are the main reasons businesses trust Codeferno over others.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`relative bg-white/90 dark:bg-white/5 rounded-xl p-6 border transition-all duration-300 
                border-gray-300 dark:border-white/20 hover:shadow-xl hover:shadow-crypto-purple/10 group animate-on-scroll`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className="bg-crypto-purple/20 dark:bg-crypto-purple/20 w-12 h-12 rounded-lg flex items-center justify-center mb-5 text-crypto-purple group-hover:bg-crypto-purple/30 transition-colors duration-300"
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-400 transition-colors duration-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
