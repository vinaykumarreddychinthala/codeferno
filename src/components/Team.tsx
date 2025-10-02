import { useState, useEffect, useRef } from "react";

// Sample team data
const teamMembers = [
  {
    name: "Vinay Kumar Reddy Chinthala",
    role: "Co-Founder",
    description: "Vinay has a background in making softwares and Codeferno is his second venture, he is currently a student in IIT Goa.",
    avatar: "vinay_pfp.jpg",
  },
  {
    name: "Agrim Chaurasia",
    role: "Founder",
    description: "Agrim has been in the business and related sectors for more than a year and has operated more than 2 businesses and is currently a student.",
    avatar: "founder.jpg",
  },

//   
// alternative
// Krishna Praneeth - Lead Marketer
// Krishna has worked with numerous businesses and has more than 5 years of experience in marketing.
// alternative
// Agrim Chaurasia - Founder
// 
// alternative
// Vinay Kumar Reddy Chinthala - Co-Founder
// Vinay has a background in making softwares and Codeferno is his second venture, he is currently a student in IIT Goa.
// alternative
// Krishna Praneeth - Lead Marketer
// Krishna has worked with numerous businesses and has more than 5 years of experience in marketing.
// alternative
// Agrim Chaurasia - Founder
// Agrim has been in the business and related sectors for more than a year and has operated more than 2 businesses and is currently a student.
  {
    name: "Ikaka-Abasi Samuel Ntuen",
    role: "Sales Head",
    description: "Ikaka-Abasi Samuel Ntuen has been working with us for more than a year and has prior experience in sales and marketing.",
    avatar: "1000143936.jpg",
  },
  {
    name: "Fritz Ngomba Kobbie",
    role: "Outreach Manager",
    description: "Fritz has over 2 years of experience in outreach and currently leads our outbound operations.",
    avatar: "4th guy.jpeg",
  },
];

const Team = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % teamMembers.length);
  };

  useEffect(() => {
    autoPlayRef.current = setInterval(() => nextSlide(), 4000);
    return () => autoPlayRef.current && clearInterval(autoPlayRef.current);
  }, []);

  const goToSlide = (index: number) => setCurrentIndex(index);

  return (
    <section className="py-24 relative overflow-hidden transition-colors duration-300 bg-[#F3F0E6] dark:bg-gradient-to-b dark:from-crypto-blue dark:to-[#12141C]">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-crypto-purple/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-crypto-light-purple/10 rounded-full filter blur-3xl animate-pulse-slow"
          style={{ animationDelay: "1.5s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white transition-colors duration-300">
            Meet Our Team
          </h2>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
            Our team of experts is committed to bringing you the best crypto trading experience.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="relative overflow-hidden max-w-4xl mx-auto"
          onMouseEnter={() => autoPlayRef.current && clearInterval(autoPlayRef.current)}
          onMouseLeave={() =>
            (autoPlayRef.current = setInterval(() => nextSlide(), 5000))
          }
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {teamMembers.map((member, index) => (
              <div key={index} className="min-w-full px-4">
                <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-8 md:p-10 text-center transition-colors duration-300">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-crypto-purple object-cover"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2 transition-colors duration-300">
                    {member.role}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 transition-colors duration-300">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-6 space-x-2">
            {teamMembers.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? "w-8 bg-crypto-purple"
                    : "w-2 bg-gray-500 dark:bg-gray-400"
                }`}
                aria-label={`Go to team member ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
