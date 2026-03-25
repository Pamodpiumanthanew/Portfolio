"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [result, setResult] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult("Sending...");
    
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", "60bf8f3c-a4cd-4b0b-9f33-9acd9155391a");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message Sent Successfully!");
        form.reset();
        setTimeout(() => setResult(""), 5000);
      } else {
        console.error("Error", data);
        setResult(data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error(error);
      setResult("Network error. Please try again later.");
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Get In <span className="gradient-text">Touch</span></h2>
          <div className="h-1 w-20 bg-primary rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12">
          {/* Contact Info */}
          <div className="flex-1 space-y-8">
            <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
            <p className="text-foreground/70 leading-relaxed mb-8">
              I'm currently looking for new opportunities as a Software Engineering or IT Intern. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-foreground/50 font-medium">Phone</p>
                  <p className="font-semibold">+94 71 396 3380</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-foreground/50 font-medium">Email</p>
                  <a href="mailto:pamodpiumantha135@gmail.com" className="font-semibold hover:text-primary transition-colors">pamodpiumantha135@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-foreground/50 font-medium">Location</p>
                  <p className="font-semibold">Koswatta, Baththaramulla, Colombo</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="flex-1">
            <form className="glass-panel p-8 rounded-3xl flex flex-col gap-6" onSubmit={onSubmit}>
              <input type="hidden" name="subject" value="New Message from Portfolio Website" />
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground/80 mb-2">Name</label>
                <input type="text" id="name" name="name" required className="w-full bg-background/50 border border-foreground/10 rounded-xl px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-foreground" placeholder="John Doe" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-2">Email</label>
                <input type="email" id="email" name="email" required className="w-full bg-background/50 border border-foreground/10 rounded-xl px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-foreground" placeholder="john@example.com" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground/80 mb-2">Message</label>
                <textarea id="message" name="message" required rows={4} className="w-full bg-background/50 border border-foreground/10 rounded-xl px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none text-foreground" placeholder="How can I help you?"></textarea>
              </div>
              <button 
                type="submit" 
                disabled={result === "Sending..."}
                className="w-full py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25 mt-2 disabled:bg-primary/50 disabled:cursor-not-allowed"
              >
                {result === "Sending..." ? "Sending..." : "Send Message"}
              </button>
              {result && result !== "Sending..." && (
                <p className={`text-center font-medium ${result.includes("Success") ? "text-green-500" : "text-red-500"}`}>
                  {result}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
