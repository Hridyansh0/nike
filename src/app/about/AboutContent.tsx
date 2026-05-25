"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/AnimatedCounter";

const RotatingShoe = dynamic(() => import("@/components/RotatingShoe"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] flex items-center justify-center">
      <div className="animate-pulse bg-gray-800 rounded-2xl w-full h-full" />
    </div>
  ),
});

export default function AboutContent() {
  return (
    <div className="min-h-screen">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 holographic opacity-20" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h1
            className="text-5xl md:text-7xl font-black mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            ABOUT <span className="text-gradient">US</span>
          </motion.h1>
          <motion.p
            className="text-gray-400 text-lg max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Bringing inspiration and innovation to every athlete in the world.
          </motion.p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <RotatingShoe />
              <p className="text-center text-gray-500 text-sm mt-2">
                Drag to rotate | 360&deg; interactive view
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-black">
                OUR <span className="text-gradient">STORE</span>
              </h2>
              <p className="text-gray-300 leading-relaxed">
                Welcome to Nike Store — your ultimate destination for authentic
                Nike footwear. We bring you the latest drops, timeless classics,
                and everything in between. From the Air Max to the Air Jordan,
                from performance running to street-ready lifestyle — we&apos;ve
                got it all.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Our curated collection features shoes for every athlete, every
                style, and every occasion. Whether you&apos;re training for a
                marathon or stepping out for the weekend, Nike has you covered.
              </p>

              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-white/5">
                <h3 className="text-xl font-bold text-white mb-3">
                  Find Us on Google
                </h3>
                <div className="aspect-video rounded-lg overflow-hidden bg-gray-700">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2795.6!2d-122.6765!3d45.5152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDXCsDMwJzU0LjciTiAxMjLCsDQwJzM1LjQiVw!5e0!3m2!1sen!2sus!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Nike Store Location"
                  />
                </div>
                <div className="mt-4 text-gray-400 text-sm">
                  <p className="font-medium text-white">
                    Nike World Headquarters
                  </p>
                  <p>One Bowerman Drive, Beaverton, OR 97005</p>
                  <p>Mon-Sat: 10:00 AM - 9:00 PM</p>
                  <p>Sun: 11:00 AM - 7:00 PM</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimatedCounter end={190} label="Countries" suffix="+" />
          <AnimatedCounter end={79000} label="Employees" suffix="+" />
          <AnimatedCounter end={1100} label="Retail Stores" suffix="+" />
          <AnimatedCounter end={50} label="Years" suffix="+" />
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-black text-center mb-12">
            OUR <span className="text-gradient">VALUES</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Innovation",
                desc: "We push the boundaries of design and technology to create products that help athletes perform at their best.",
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
              },
              {
                title: "Sustainability",
                desc: "Move to Zero is Nike's journey toward zero carbon and zero waste. We're committed to protecting the future of sport.",
                icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064",
              },
              {
                title: "Community",
                desc: "If you have a body, you are an athlete. We believe in the power of sport to bring people together and inspire change.",
                icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
              },
            ].map((value) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-white/5 hover:border-orange-500/30 transition-all group"
              >
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-500/20 transition-colors">
                  <svg
                    className="w-6 h-6 text-orange-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={value.icon}
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
