"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Send,
  User,
  MessageSquare,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Phone,
  MapPin,
} from "lucide-react";

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setLoading(true);
    setSuccess("");
    setError("");

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      )
      .then(
        () => {
          setSuccess("Message sent successfully! ✨");
          setLoading(false);
          form.current?.reset();
          setTimeout(() => setSuccess(""), 5000);
        },
        (error) => {
          console.error("EmailJS error:", error);
          setError("Something went wrong. Please try again. ❌");
          setLoading(false);
          setTimeout(() => setError(""), 5000);
        },
      );
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full px-4 sm:px-6 py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden"
    >
      {/* Full screen background */}
      <div className="absolute inset-0 -z-10">
        {/* Base dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f0f1a] to-[#0a0a0f]" />

        {/* Animated gradient blobs */}
        <div className="absolute top-0 -left-40 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-0 -right-40 w-80 h-80 bg-purple-600/20 rounded-full blur-[100px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs sm:text-sm font-medium mb-4 sm:mb-6"
          >
            <Sparkles size={14} />
            <span>Get in Touch</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent px-4">
            Let's Work Together
          </h2>

          <p className="text-gray-400 mt-3 sm:mt-4 max-w-md mx-auto text-sm sm:text-base px-4">
            Have a project in mind? I'd love to hear about it.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-start px-4 sm:px-0">
          {/* Left side - Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 sm:space-y-8"
          >
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-xl sm:text-2xl font-semibold text-white">
                Let's create something amazing together
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                Whether you have a question, a project proposal, or just want to
                say hi, I'm just a message away. I typically respond within 2
                hours.
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {/* Email */}
              <a
                href="mailto:mir2005mirzeyev@gmail.com?subject=Job Opportunity&body=Hello Mirza,"
                className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all group"
              >
                <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-blue-500/20 text-blue-400 group-hover:scale-110 transition-transform">
                  <Mail size={18} className="sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-400">
                    Email me at
                  </p>
                  <p className="text-white font-medium text-sm sm:text-base truncate">
                    mir2005mirzeyev@gmail.com
                  </p>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+994503765575"
                className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all group"
              >
                <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-green-500/20 text-green-400 group-hover:scale-110 transition-transform">
                  <Phone size={18} className="sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-400">
                    Call or WhatsApp
                  </p>
                  <p className="text-white font-medium text-sm sm:text-base truncate">
                    +994 50 376 55 75
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all group">
                <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-purple-500/20 text-purple-400 group-hover:scale-110 transition-transform">
                  <MapPin size={18} className="sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-400">Based in</p>
                  <p className="text-white font-medium text-sm sm:text-base truncate">
                    Baku, Azerbaijan
                  </p>
                </div>
              </div>

              {/* Response time */}
              <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-orange-500/20 text-orange-400">
                  <MessageSquare size={18} className="sm:w-5 sm:h-5" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-gray-400">
                    Average response time
                  </p>
                  <p className="text-white font-medium text-sm sm:text-base">
                    &lt; 2 hours
                  </p>
                </div>
              </div>
            </div>

            {/* Availability indicator */}
            <div className="flex items-center gap-2 pt-2 sm:pt-4">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs sm:text-sm text-gray-400">
                Available for freelance work
              </span>
            </div>
          </motion.div>

          {/* Right side - Form */}
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4 sm:space-y-5"
          >
            {/* Name input */}
            <div className="group">
              <div className="relative">
                <User
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-400 transition-colors"
                  size={18}
                />
                <input
                  type="text"
                  name="user_name"
                  placeholder="Your name"
                  required
                  className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 text-sm sm:text-base outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                />
              </div>
            </div>

            {/* Email input */}
            <div className="group">
              <div className="relative">
                <Mail
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-400 transition-colors"
                  size={18}
                />
                <input
                  type="email"
                  name="user_email"
                  placeholder="Your email"
                  required
                  className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 text-sm sm:text-base outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                />
              </div>
            </div>

            {/* Message textarea */}
            <div className="group">
              <div className="relative">
                <MessageSquare
                  className="absolute left-3 sm:left-4 top-3 sm:top-4 text-gray-500 group-focus-within:text-blue-400 transition-colors"
                  size={18}
                />
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell me about your project..."
                  required
                  className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 text-sm sm:text-base outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all resize-none"
                />
              </div>
            </div>

            {/* Submit button */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              className="relative w-full py-3 sm:py-4 rounded-xl sm:rounded-2xl font-semibold text-white text-sm sm:text-base overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 transition-transform duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send
                      size={16}
                      className="sm:w-[18px] sm:h-[18px] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </>
                )}
              </span>
            </motion.button>

            {/* Status messages */}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-2 p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-green-500/10 border border-green-500/20 text-green-400"
              >
                <CheckCircle size={14} className="sm:w-4 sm:h-4" />
                <span className="text-xs sm:text-sm">{success}</span>
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-2 p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-red-500/10 border border-red-500/20 text-red-400"
              >
                <AlertCircle size={14} className="sm:w-4 sm:h-4" />
                <span className="text-xs sm:text-sm">{error}</span>
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
