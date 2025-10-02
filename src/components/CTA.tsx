import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden transition-colors duration-300 bg-[#F3F0E6] dark:bg-gradient-to-b dark:from-crypto-blue dark:to-[#12141C]">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-crypto-purple/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-crypto-light-purple/10 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl p-8 md:p-12 text-center backdrop-blur-md transition-colors duration-300 dark:bg-white/5 dark:border-white/10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in text-gray-900 dark:text-white transition-colors duration-300">
            Ready to Expand Your Business with <span className="text-gradient">New Clients</span>?
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-lg mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Join the growing number of business owners who have partnered with Codeferno to successfully grow their client network.

          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <a href="https://calendly.com/codeferno/15-minute-discussions 
" target="blank">
            <Button size="lg" className="bg-crypto-purple hover:bg-crypto-dark-purple text-white px-8 py-6">
              Schedule a Call with Us

              <ArrowRight className="ml-2 h-5 w-5" />
            </Button></a>
            <Link to={"/case-study"}>
            <Button variant="outline" size="lg" className="border-gray-300 text-gray-100 hover:text-gray-900 hover:bg-gray-100 py-6 transition-colors duration-300 dark:border-white/20 dark:text-white dark:hover:bg-white/5">
              Case Studies

            </Button></Link>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default CTA;
