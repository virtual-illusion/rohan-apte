import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";

/*
  To enable contact form mailing:
  1) Create an EmailJS account (https://www.emailjs.com/)
  2) Create an email service and template
  3) Replace SERVICE_ID, TEMPLATE_ID, USER_ID below with your values
*/

const SERVICE_ID = "YOUR_EMAILJS_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const USER_ID = "YOUR_USER_ID";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // if you replace with real ids, uncomment the line below
      // await emailjs.send(SERVICE_ID, TEMPLATE_ID, form, USER_ID);
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-4xl mb-4">Contact</h2>
        <p className="text-gray-300 mb-8">I'm open to collaborating on full-time roles (available Dec 2025), consulting and freelance projects.</p>

        <motion.form initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} onSubmit={handleSubmit} className="bg-white/6 p-6 rounded-xl">
          <label className="block mb-2 text-sm text-gray-300">Name</label>
          <input name="name" value={form.name} onChange={onChange} className="w-full mb-4 p-3 rounded-md bg-transparent border border-white/10" required />

          <label className="block mb-2 text-sm text-gray-300">Email</label>
          <input name="email" type="email" value={form.email} onChange={onChange} className="w-full mb-4 p-3 rounded-md bg-transparent border border-white/10" required />

          <label className="block mb-2 text-sm text-gray-300">Message</label>
          <textarea name="message" rows="5" value={form.message} onChange={onChange} className="w-full mb-4 p-3 rounded-md bg-transparent border border-white/10" required />

          <div className="flex items-center gap-4">
            <button type="submit" className="px-5 py-2 rounded-md bg-gradient-to-r from-primary to-accent text-black font-semibold">
              Send Message
            </button>
            {status === "sending" && <span className="text-sm text-gray-300">Sending...</span>}
            {status === "sent" && <span className="text-sm text-green-300">Sent — thanks!</span>}
            {status === "error" && <span className="text-sm text-red-300">Failed to send. Try again.</span>}
          </div>

          <div className="mt-6 text-gray-300">
            <p>Email: <a href="mailto:rohanca1209@gmail.com" className="text-white">rohanca1209@gmail.com</a></p>
            <p className="mt-1">LinkedIn: <a href="https://www.linkedin.com/in/rohan-apte" target="_blank" rel="noreferrer" className="text-white">linkedin.com/in/rohan-apte</a></p>
            <p className="mt-1">Location: Tucson, AZ</p>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
