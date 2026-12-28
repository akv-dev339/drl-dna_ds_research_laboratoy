
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    title: "Agricultural & Horticultural Consultancy",
    description:
      "Professional agricultural consultancy and technical advisory services backed by extensive ICAR research experience.",
  },
  {
    title: "Expertise in Horticulture & Crop Management",
    description:
      "Scientific guidance in fruit, vegetable and flower cultivation, nursery management and protected farming.",
  },
  {
    title: "Quality Seed Production & Management",
    description:
      "Specialized technical guidance in soybean seed production, seed quality, processing and storage.",
  },
  {
    title: "Scientific Farming, Sustainable Future",
    description:
      "Empowering farmers, FPOs and agricultural institutions through research-based solutions and practical guidance.",
  },
];

const services = [
  {
    icon: "🌳",
    title: "Horticulture Consultancy",
    items: [
      "Fruit, vegetable and flower cultivation",
      "Nursery establishment and management",
      "Protected cultivation (Polyhouse & Greenhouse)",
      "Kitchen gardening and terrace gardening",
      "Scientific horticultural crop management",
      "Nutrient and irrigation management",
    ],
  },
  {
    icon: "🌾",
    title: "Seed Production & Management",
    items: [
      "Soybean seed production technology",
      "Quality seed production",
      "Seed multiplication and maintenance",
      "Seed processing, grading and storage",
      "Seed quality management",
      "Scientific seed production practices",
    ],
  },
  {
    icon: "🚜",
    title: "Agricultural Consultancy",
    items: [
      "Crop production and management",
      "Farm planning and management",
      "Integrated nutrient management",
      "Farmer training and capacity building",
      "Agricultural technology transfer",
      "Field demonstrations and technical guidance",
    ],
  },
];

const audiences = [
  "Farmers",
  "FPOs",
  "Seed Companies",
  "Nurseries",
  "Agri-Startups",
  "NGOs",
  "Agricultural Institutions",
];

const consultationModes = [
  {
    icon: "👨‍🌾",
    title: "Personal Consultation",
    desc: "One-to-one professional agricultural guidance.",
  },
  {
    icon: "🌱",
    title: "Farm Visits",
    desc: "On-site assessment and practical technical advice.",
  },
  {
    icon: "💻",
    title: "Online Advisory",
    desc: "Agricultural consultancy from anywhere.",
  },
  {
    icon: "🎓",
    title: "Training & Workshops",
    desc: "Knowledge-sharing and farmer capacity development.",
  },
];

export default function AgricultureConsultancyPage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  const phoneNumber = ""; // Add contact number with country code

  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* HERO SECTION - NO FARM IMAGES */}
      <section
        id="home"
        className="relative min-h-[570px] md:min-h-[680px] overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-emerald-700"
      >
        {/* Decorative background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full border-[40px] border-white" />
          <div className="absolute -bottom-40 -left-20 w-[500px] h-[500px] rounded-full border-[50px] border-white" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto min-h-[570px] md:min-h-[680px] px-6 flex flex-col justify-center">

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl text-white"
            >
              <p className="uppercase tracking-[3px] text-green-300 text-xs md:text-sm font-bold mb-5">
                DNA-DS Research Laboratory
              </p>

              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                {slides[activeSlide].title}
              </h1>

              <p className="mt-6 text-lg text-green-100 leading-relaxed max-w-2xl">
                {slides[activeSlide].description}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#services"
                  className="bg-green-500 hover:bg-green-600 px-7 py-3 rounded-lg font-semibold transition"
                >
                  Explore Specializations
                </a>

                <a
                  href="#contact"
                  className="border border-white/80 hover:bg-white hover:text-green-900 px-7 py-3 rounded-lg font-semibold transition"
                >
                  Get Consultation
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider controls */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 text-white text-2xl hover:bg-green-700 transition"
        >
          ‹
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 text-white text-2xl hover:bg-green-700 transition"
        >
          ›
        </button>

        {/* Slider indicators */}
        <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                activeSlide === index
                  ? "w-9 bg-green-300"
                  : "w-2.5 bg-white/70"
              }`}
            />
          ))}
        </div>
      </section>

      {/* EXPERIENCE HIGHLIGHT */}
      <section className="bg-green-900 text-white py-7 px-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
          <div>
            <p className="text-green-300 text-xs uppercase tracking-widest font-bold">
              Professional Expertise
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-1">
              Retired Assistant Chief Technical Officer (ACTO)
            </h2>

            <p className="text-green-100/80 text-sm mt-1">
              ICAR – Indian Institute of Soybean Research, Indore
            </p>
          </div>

          <div className="border border-green-500/60 rounded-xl px-7 py-4">
            <p className="text-3xl font-bold text-green-300">2×</p>
            <p className="text-sm font-medium">
              President's Award Recipient
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION - NO FARM IMAGES */}
      <section id="about" className="py-20 px-5 bg-[#F7FAF6]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div>
            <p className="text-green-700 uppercase tracking-widest text-sm font-bold">
              About Our Consultant
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 leading-tight">
              Experience, Research & Scientific Agricultural Guidance
            </h2>

            <div className="w-20 h-1 bg-green-600 mt-6 rounded-full" />

            <p className="text-slate-600 mt-7 leading-8">
              Shyam Kishore Verma, Retired Assistant Chief Technical Officer
              (ACTO), ICAR – Indian Institute of Soybean Research, Indore,
              is an experienced agricultural professional and recipient of
              the President's Award on two occasions.
            </p>

            <p className="text-slate-600 mt-4 leading-8">
              With extensive experience in agricultural research and
              technology development, he provides professional agricultural,
              horticultural and technical consultancy services. His expertise
              covers horticultural crop production, nursery management,
              protected cultivation, soybean seed production technology,
              quality seed management and scientific farming practices.
            </p>

            <p className="text-slate-600 mt-4 leading-8">
              His objective is to connect scientific agricultural knowledge
              with practical field-level solutions, supporting farmers,
              institutions and agricultural enterprises in achieving
              sustainable development.
            </p>

            <a
              href="#consultant"
              className="inline-block mt-7 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Meet the Consultant
            </a>
          </div>

          {/* Text-based expertise panel instead of farm photographs */}
          <div className="bg-gradient-to-br from-green-900 to-emerald-700 rounded-3xl p-8 md:p-12 text-white shadow-xl min-h-[350px] flex flex-col justify-center">
            <p className="text-green-300 uppercase tracking-widest text-sm font-bold">
              Areas of Expertise
            </p>

            <h3 className="text-3xl font-bold mt-4">
              Research-Based Agricultural Solutions
            </h3>

            <div className="mt-8 space-y-5">
              {[
                "Horticulture & Protected Cultivation",
                "Soybean Seed Production Technology",
                "Scientific Crop Management",
                "Farmer Training & Technical Guidance",
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-4">
                  <span className="w-9 h-9 shrink-0 rounded-full bg-green-400/20 flex items-center justify-center text-green-300 font-bold">
                    {index + 1}
                  </span>
                  <p className="text-green-50 font-medium">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 pt-6 border-t border-white/20">
              <p className="text-green-200 text-sm">
                Professional Experience
              </p>
              <p className="text-2xl font-bold mt-1">
                ICAR – Indore
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SPECIALIZATIONS */}
      <section id="services" className="py-20 px-5 bg-white">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-green-700 uppercase tracking-widest text-sm font-bold">
              Areas of Specialization
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
              Agricultural & Horticultural Consultancy
            </h2>

            <p className="text-slate-500 mt-4 leading-7">
              Comprehensive technical expertise and scientific guidance
              across agriculture, horticulture and seed production.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl border border-green-100 bg-[#FAFCF9] hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <div className="text-4xl mb-5">{service.icon}</div>

                <h3 className="text-xl font-bold text-green-900 mb-5">
                  {service.title}
                </h3>

                <ul className="space-y-3">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-slate-600 text-sm leading-6"
                    >
                      <span className="text-green-600 font-bold mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONSULTANT PROFILE */}
      <section id="consultant" className="py-20 px-5 bg-[#F0F7EF]">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-green-700 uppercase tracking-widest text-sm font-bold">
              Professional Guidance
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
              Meet Our Agriculture Consultant
            </h2>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-[340px_1fr]">

            <div className="bg-green-900 flex flex-col items-center justify-center p-8 text-white">
              <img
                src="/agriculture/consultant.jpeg"
                alt="Shyam Kishore Verma"
                className="w-56 h-56 object-cover rounded-full border-4 border-white/80 shadow-xl"
              />

              <p className="text-green-200 text-xs uppercase tracking-widest mt-7">
                Former ICAR Professional
              </p>

              <p className="font-semibold text-center mt-2">
                Two-Time President's Award Winner
              </p>
            </div>

            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-bold text-green-900">
                Mr. Shyam Kishore Verma
              </h3>

              <p className="text-green-700 font-semibold mt-3">
                Retired Assistant Chief Technical Officer (ACTO)
              </p>

              <p className="text-slate-500 text-sm mt-2">
                ICAR – Indian Institute of Soybean Research, Indore
              </p>

              <div className="w-16 h-1 bg-green-600 my-6" />

              <p className="text-slate-600 leading-8">
                An experienced agricultural professional with a strong
                background in agricultural research and technology
                development. Recognized with the President's Award on
                two occasions, he offers specialized consultancy in
                horticulture, soybean seed production, quality seed
                management, crop management and sustainable agricultural
                practices.
              </p>

              <p className="text-slate-600 leading-8 mt-4">
                His consultancy focuses on providing practical,
                research-oriented technical solutions to farmers,
                FPOs, seed companies, nurseries and agricultural
                institutions.
              </p>

              <a
                href="#contact"
                className="mt-7 inline-flex w-fit bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Book a Consultation →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONSULTANCY FOR */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-6xl mx-auto text-center">

          <p className="text-green-700 uppercase tracking-widest text-sm font-bold">
            Who Can Benefit
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
            Consultancy Services For
          </h2>

          <p className="text-slate-500 mt-4 max-w-2xl mx-auto leading-7">
            Professional agricultural guidance and technical support
            for individuals, businesses and organizations across the
            agricultural sector.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            {audiences.map((item) => (
              <div
                key={item}
                className="px-6 py-4 rounded-xl bg-[#F0F7EF] border border-green-100 text-green-900 font-semibold hover:bg-green-800 hover:text-white transition"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONSULTATION MODES */}
      <section className="py-20 px-5 bg-[#F7FAF6]">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-green-700 uppercase tracking-widest text-sm font-bold">
              How We Help
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
              Available Consultancy Services
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {consultationModes.map((mode, index) => (
              <motion.div
                key={mode.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-7 text-center shadow-sm border border-green-100 hover:shadow-lg transition"
              >
                <div className="text-4xl mb-5">{mode.icon}</div>

                <h3 className="text-lg font-bold text-green-900">
                  {mode.title}
                </h3>

                <p className="text-slate-500 text-sm leading-6 mt-3">
                  {mode.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-5 bg-green-950 text-white">
        <div className="max-w-5xl mx-auto text-center">

          <p className="text-green-300 uppercase tracking-widest text-sm font-bold">
            Get in Touch
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mt-4">
            Let's Grow a Better Agricultural Future Together
          </h2>

          <p className="text-green-100/80 mt-6 leading-8 max-w-2xl mx-auto">
            Connect with Mr. Shyam Kishore Verma for professional
            agricultural consultancy, horticultural guidance, seed
            production advisory, farm visits and training programmes.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">

            {phoneNumber ? (
              <>
                <a
                  href={`tel:+${phoneNumber}`}
                  className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-lg font-bold transition"
                >
                  📞 Call for Consultation
                </a>

                <a
                  href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(
                    "Hello, I would like to enquire about agricultural consultancy services."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-green-900 hover:bg-green-100 px-8 py-4 rounded-lg font-bold transition"
                >
                  WhatsApp Enquiry →
                </a>
              </>
            ) : (
              <a
                href="/contact"
                className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-lg font-bold transition"
              >
                Contact Us →
              </a>
            )}

          </div>

          <div className="mt-14 pt-8 border-t border-green-800">
            <h3 className="text-xl font-bold">
              Shyam Kishore Verma
            </h3>

            <p className="text-green-300 text-sm mt-2">
              Retired ACTO | ICAR – Indian Institute of Soybean Research, Indore
            </p>

            <p className="text-green-100/70 text-sm mt-5">
              Experienced Guidance • Scientific Farming • Sustainable Agriculture
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#071D13] text-green-100/70 py-5 px-5 text-center text-sm">
        © {new Date().getFullYear()} DNA-DS Research Laboratory. All Rights Reserved.
      </footer>

    </main>
  );
}
