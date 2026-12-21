"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  FiCheckCircle,
  FiEdit3,
  FiMail,
  FiMessageSquare,
  FiSend,
} from "react-icons/fi";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!email || !subject || !message) {
      toast.error("Please fill in all fields before sending.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append("access_key", "fb13549e-e6c0-44e8-9712-5bda7ef15299");
      payload.append("email", email);
      payload.append("subject", subject);
      payload.append("message", message);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        toast.success("Message sent successfully! I'll get back to you soon.");
        setIsSubmitted(true);
        setFormData({ email: "", subject: "", message: "" });
      } else {
        toast.error(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="flex-1 w-full max-w-xl lg:max-w-none"
    >
      <div className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xl shadow-2xl shadow-black/5 dark:shadow-black/30 transition-all duration-300 hover:border-secondary/40">
        <div className="h-1 w-full bg-linear-to-r from-secondary via-purple-500 to-cyan-400" />

        <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-secondary/10 blur-3xl opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative flex items-center justify-between border-b border-border/50 px-6 py-4 gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          </div>
          <a
            href="mailto:call2chetannada@gmail.com"
            className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 hover:text-secondary transition-colors duration-300 truncate"
          >
            call2chetannada@gmail.com
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative flex flex-col gap-5 p-6 sm:p-8"
          noValidate
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-email"
              className="text-[11px] sm:text-xs font-semibold text-text flex items-center gap-2"
            >
              <FiMail className="text-secondary" size={15} />
              Your email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className="w-full rounded-xl border border-border/70 bg-body/80 px-4 py-3 text-xs text-text placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none transition-all duration-300 focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-subject"
              className="text-[11px] sm:text-xs font-semibold text-text flex items-center gap-2"
            >
              <FiEdit3 className="text-secondary" size={15} />
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              value={formData.subject}
              onChange={handleChange}
              placeholder="Job opportunity / Just saying hi!"
              className="w-full rounded-xl border border-border/70 bg-body/80 px-4 py-3 text-xs text-text placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none transition-all duration-300 focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="contact-message"
                className="text-[11px] sm:text-xs font-semibold text-text flex items-center gap-2"
              >
                <FiMessageSquare className="text-secondary" size={15} />
                Message
              </label>
              <span className="text-[0.7rem] text-neutral-400 dark:text-neutral-500">
                {formData.message.length} chars
              </span>
            </div>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              className="w-full resize-none rounded-xl border border-border/70 bg-body/80 px-4 py-3 text-xs text-text placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none transition-all duration-300 focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            />
          </div>

          {isSubmitted && (
            <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-[11px] sm:text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <FiCheckCircle className="shrink-0" size={17} />
              <span>
                Thanks for reaching out! Your message has been received.
              </span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="group/btn relative mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-xs font-semibold text-white bg-linear-to-r from-violet-600 via-indigo-500 to-cyan-400 shadow-lg shadow-violet-500/30 transition-all duration-500 hover:scale-[1.02] hover:shadow-xl hover:shadow-cyan-400/35 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden cursor-pointer"
          >
            <span className="absolute inset-0 rounded-xl bg-linear-to-r from-cyan-400 via-indigo-500 to-violet-600 opacity-0 -translate-x-full transition-all duration-500 group-hover/btn:opacity-100 group-hover/btn:translate-x-0" />
            <span className="absolute inset-0 rounded-xl bg-linear-to-r from-cyan-400 via-indigo-500 to-violet-600 opacity-0 blur-lg transition-opacity duration-500 group-hover/btn:opacity-50" />
            <span className="relative z-10 flex items-center gap-2">
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <FiSend
                    size={16}
                    className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  />
                </>
              )}
            </span>
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default ContactForm;
