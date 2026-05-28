import { motion } from "framer-motion";
import "./App.css";

function App() {
  return (
    <div className="bg-black text-white min-h-screen">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold">AI Nexus</h1>

        <button className="bg-white text-black px-5 py-2 rounded-xl">
          Sign Up
        </button>
      </nav>

      {/* HERO */}
      <section className="text-center py-28 px-6">

        <motion.h1
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-bold mb-6"
        >
          Build AI Websites Faster
        </motion.h1>

        <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-8">
          Launch beautiful AI-powered landing pages with animations,
          chatbot UI, pricing tables, and responsive design.
        </p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          className="bg-white text-black px-8 py-4 rounded-2xl font-semibold"
        >
          Get Started
        </motion.button>
      </section>

      {/* FEATURES */}
      <section className="grid md:grid-cols-3 gap-8 px-10 pb-24">

        {[
          "AI Content Generator",
          "Framer Motion Animations",
          "Dark Mode Interface"
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className="bg-gray-900 p-8 rounded-2xl"
          >
            <h2 className="text-2xl font-bold mb-4">{item}</h2>

            <p className="text-gray-400">
              Professional modern UI components powered by AI tools.
            </p>
          </motion.div>
        ))}
      </section>

      {/* PRICING */}
      <section className="px-10 pb-24">

        <h2 className="text-4xl font-bold text-center mb-14">
          Pricing Plans
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-gray-900 p-8 rounded-2xl text-center">
            <h3 className="text-2xl font-bold mb-4">Starter</h3>
            <p className="text-5xl font-bold mb-6">$19</p>
            <button className="bg-white text-black px-6 py-3 rounded-xl">
              Choose Plan
            </button>
          </div>

          <div className="bg-white text-black p-8 rounded-2xl text-center">
            <h3 className="text-2xl font-bold mb-4">Pro</h3>
            <p className="text-5xl font-bold mb-6">$49</p>
            <button className="bg-black text-white px-6 py-3 rounded-xl">
              Choose Plan
            </button>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl text-center">
            <h3 className="text-2xl font-bold mb-4">Enterprise</h3>
            <p className="text-5xl font-bold mb-6">$99</p>
            <button className="bg-white text-black px-6 py-3 rounded-xl">
              Choose Plan
            </button>
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-10 pb-24">

        <h2 className="text-4xl font-bold text-center mb-14">
          Testimonials
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-gray-900 p-8 rounded-2xl">
            <p className="text-gray-400 mb-4">
              “This AI platform helped us launch our startup website in one day.”
            </p>

            <h4 className="font-bold">— Alex Johnson</h4>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl">
            <p className="text-gray-400 mb-4">
              “The animations and chatbot UI look incredibly modern.”
            </p>

            <h4 className="font-bold">— Sarah Lee</h4>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500">
        © 2026 AI Nexus. All rights reserved.
      </footer>

    </div>
  );
}

export default App;