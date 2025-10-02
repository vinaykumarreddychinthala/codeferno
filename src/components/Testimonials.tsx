import { useState, useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { testimonials } from '../data/testimonials';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const goToSlide = (index: number) => setCurrentIndex(index);

  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(nextSlide, 5000);
    }
    return () => autoPlayRef.current && clearInterval(autoPlayRef.current);
  }, [isAutoPlaying]);

  return (
    <section className="py-24 relative overflow-hidden transition-colors duration-300 bg-[#F3F0E6] dark:bg-gradient-to-b dark:from-crypto-blue dark:to-[#12141C]">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-crypto-purple/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-crypto-light-purple/10 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 space-y-20">
       
        {/* Video Testimonials */}
        <div className="max-w-6xl mx-auto space-y-6">
          <h3 className="text-2xl font-semibold text-center text-gray-900 dark:text-white transition-colors duration-300">
            Hear from Those Who Trust Us
          </h3>
          <p className="text-center text-gray-700 dark:text-gray-300 text-sm max-w-2xl mx-auto transition-colors duration-300">
            Some of our video testimonials
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              'https://www.youtube.com/embed/eHbFHfd6k-U',
              'https://www.youtube.com/embed/A5TJx8kkrfY',
              'https://www.youtube.com/embed/VMjYgv1CeEU',
            ].map((src, i) => (
              <div key={i} className="rounded-xl border border-gray-200 dark:border-white/10 bg-white/90 dark:bg-white/5 p-3">
                <div className="aspect-video overflow-hidden rounded-md">
                  <iframe
                    className="w-full h-full rounded-md"
                    src={src}
                    title={`Testimonial Video ${i + 1}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
