import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  PenTool,
  ShieldCheck,
  Droplets,
} from "lucide-react";

// Custom SVG fallback for Instagram to avoid missing export errors
const InstagramIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const portfolioImages = [
  "https://images.unsplash.com/photo-1611501271407-f28c46006429?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1590246814883-58801f9ce069?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1560343776-97e7d202ff0e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1621570074981-ee6a0145c8b5?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1529124479361-39659b9d628f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1585373683920-671438c82bfa?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1562962230-16e4623d36e6?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1550634151-5b72df48680c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1605369680370-d02c52df11c4?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1588693893608-fb9e9f6eb3dc?auto=format&fit=crop&w=800&q=80",
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [visibleImages, setVisibleImages] = useState(6);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);

    // IMPORTANT TO RECEIVE EMAILS:
    // 1. Go to https://web3forms.com/
    // 2. Enter 'moonnighttattoos@gmail.com' to generate your free Access Key.
    // 3. Replace "YOUR_ACCESS_KEY_HERE" below with the key they email you.
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    // Optional: sets the subject line of the email you receive
    formData.append("subject", "New Booking Request - Moon Night Tattoo");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setSubmitStatus("success");
        e.target.reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    }

    setIsSubmitting(false);
  };

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Studio", href: "#studio" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Artists", href: "#artists" },
    { name: "Contact", href: "#contact" },
  ];

  const toggleGallery = (e) => {
    e.preventDefault();
    if (visibleImages >= portfolioImages.length) {
      setVisibleImages(6);
      // Optional: scroll back to portfolio top smoothly
      document
        .getElementById("portfolio")
        .scrollIntoView({ behavior: "smooth" });
    } else {
      setVisibleImages(portfolioImages.length);
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-300 font-body selection:bg-red-900 selection:text-white">
      <style>
        {`
          html { scroll-behavior: smooth; }
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');
          .font-elegant { font-family: 'Playfair Display', serif; }
          .font-body { font-family: 'Montserrat', sans-serif; }
        `}
      </style>

      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/90 backdrop-blur-md border-b border-zinc-900 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <a
              href="#"
              className="text-2xl font-elegant tracking-widest text-white uppercase flex items-center gap-2"
            >
              <PenTool className="w-6 h-6 text-red-700" />
              MOON NIGHT TATTOO
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm tracking-widest uppercase hover:text-white transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="border border-red-700 px-5 py-2 text-sm tracking-widest uppercase text-red-500 hover:bg-red-700 hover:text-white transition-all duration-300"
              >
                Book Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-zinc-300 hover:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-red-500" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div
          className={`md:hidden absolute top-full left-0 w-full bg-black border-b border-zinc-900 transition-all duration-300 overflow-hidden ${
            isMobileMenuOpen ? "max-h-96 py-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col space-y-4 px-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm tracking-widest uppercase block py-2 hover:text-red-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=2070&q=80"
            alt="Tattoo Artist Working"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <h2 className="text-red-700 tracking-[0.3em] uppercase text-sm mb-6 font-medium">
            Premium Tattoo Studio
          </h2>
          <h1 className="text-5xl md:text-7xl font-elegant text-white mb-8 leading-tight">
            Wear Your Story <br className="hidden md:block" /> On Your Skin
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto font-light">
            Award-winning artists specializing in fine line, blackwork, and
            traditional tattoos in a sterile, welcoming environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#portfolio"
              className="bg-red-700 text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-red-800 transition-colors flex items-center justify-center gap-2 font-medium"
            >
              View Our Work
            </a>
            <a
              href="#contact"
              className="border border-red-700/50 text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-red-950/30 hover:border-red-700 transition-colors flex items-center justify-center gap-2"
            >
              Consultation <ArrowRight className="w-4 h-4 text-red-500" />
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="studio" className="py-24 bg-black border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto border border-zinc-800 flex items-center justify-center mb-6 group-hover:border-red-700 transition-colors duration-500">
                <PenTool className="w-6 h-6 text-red-800 group-hover:text-red-500 transition-colors" />
              </div>
              <h3 className="text-white text-lg uppercase tracking-widest mb-3 font-elegant">
                Custom Designs
              </h3>
              <p className="text-zinc-500 font-light leading-relaxed">
                Every piece is tailored to your vision. We collaborate closely
                to ensure your tattoo is uniquely yours.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto border border-zinc-800 flex items-center justify-center mb-6 group-hover:border-red-700 transition-colors duration-500">
                <ShieldCheck className="w-6 h-6 text-red-800 group-hover:text-red-500 transition-colors" />
              </div>
              <h3 className="text-white text-lg uppercase tracking-widest mb-3 font-elegant">
                Hospital Grade
              </h3>
              <p className="text-zinc-500 font-light leading-relaxed">
                Your safety is paramount. We operate strictly above health
                department standards with 100% disposable setups.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto border border-zinc-800 flex items-center justify-center mb-6 group-hover:border-red-700 transition-colors duration-500">
                <Droplets className="w-6 h-6 text-red-800 group-hover:text-red-500 transition-colors" />
              </div>
              <h3 className="text-white text-lg uppercase tracking-widest mb-3 font-elegant">
                Premium Inks
              </h3>
              <p className="text-zinc-500 font-light leading-relaxed">
                We use only the highest quality, vegan-friendly inks ensuring
                vibrant, long-lasting art that heals beautifully.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section id="portfolio" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-elegant text-white mb-6">
            Recent Works
          </h2>
          <div className="w-16 h-px bg-red-700 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 px-1">
          {portfolioImages.slice(0, visibleImages).map((src, index) => (
            <div
              key={index}
              className="relative group aspect-square overflow-hidden bg-black"
            >
              <img
                src={src}
                alt={`Tattoo Portfolio ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-40"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-white uppercase tracking-[0.2em] text-sm border border-red-700 bg-red-950/40 backdrop-blur-sm px-6 py-3 hover:bg-red-700 transition-colors cursor-pointer">
                  View Details
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button
            onClick={toggleGallery}
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-red-500 uppercase tracking-widest text-sm transition-colors cursor-pointer"
          >
            {visibleImages >= portfolioImages.length
              ? "Show Less"
              : "View Full Gallery"}
            <ArrowRight
              className={`w-4 h-4 transition-transform duration-300 ${visibleImages >= portfolioImages.length ? "-rotate-90" : "rotate-90"}`}
            />
          </button>
        </div>
      </section>

      {/* Artists Section */}
      <section id="artists" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-elegant text-white mb-6">
              Our Artists
            </h2>
            <div className="w-16 h-px bg-red-700 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Artist 1 */}
            <div className="group">
              <div className="aspect-[3/4] overflow-hidden mb-6 relative border border-zinc-900 group-hover:border-red-900/50 transition-colors">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                  alt="Artist 1"
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-[0.2] group-hover:scale-105"
                />
              </div>
              <h3 className="text-2xl font-elegant text-white mb-2">
                Elena Rostova
              </h3>
              <p className="text-red-700 text-sm tracking-widest uppercase mb-4">
                Fine Line / Blackwork
              </p>
              <p className="text-zinc-400 font-light mb-4">
                Specializing in delicate botanical illustrative blackwork. With
                over 8 years of experience, Elena creates timeless pieces that
                flow with the body.
              </p>
              <a
                href="#"
                className="text-white flex items-center gap-2 hover:text-red-500 transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-red-700" /> @elena.ink
              </a>
            </div>

            {/* Artist 2 */}
            <div className="group">
              <div className="aspect-[3/4] overflow-hidden mb-6 relative border border-zinc-900 group-hover:border-red-900/50 transition-colors">
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80"
                  alt="Artist 2"
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-[0.2] group-hover:scale-105"
                />
              </div>
              <h3 className="text-2xl font-elegant text-white mb-2">
                Marcus Vance
              </h3>
              <p className="text-red-700 text-sm tracking-widest uppercase mb-4">
                Traditional / Japanese
              </p>
              <p className="text-zinc-400 font-light mb-4">
                Marcus brings bold lines and solid color packing to classic
                traditional and neo-Japanese concepts, ensuring designs that
                stand the test of time.
              </p>
              <a
                href="#"
                className="text-white flex items-center gap-2 hover:text-red-500 transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-red-700" /> @vancetattoo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-24 bg-zinc-950 border-t border-zinc-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-4xl font-elegant text-white mb-8">
                Ready to get inked?
              </h2>
              <p className="text-zinc-400 font-light mb-12">
                We accept walk-ins based on availability, but appointments are
                highly recommended for larger custom pieces. Fill out the form
                or reach out directly to start your consultation.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-red-700 mt-1" />
                  <div>
                    <h4 className="text-white uppercase tracking-widest text-sm mb-1">
                      Studio Location
                    </h4>
                    <p className="text-zinc-400 font-light">
                      123 Inkwell Avenue
                      <br />
                      Creative District, CD 90210
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-red-700 mt-1" />
                  <div>
                    <h4 className="text-white uppercase tracking-widest text-sm mb-1">
                      Call Us
                    </h4>
                    <p className="text-zinc-400 font-light">
                      +1 (555) 123-4567
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-red-700 mt-1" />
                  <div>
                    <h4 className="text-white uppercase tracking-widest text-sm mb-1">
                      Email
                    </h4>
                    <p className="text-zinc-400 font-light">
                      moonnighttattoos@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="bg-black p-8 border border-zinc-900 relative"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-900 via-red-700 to-red-900"></div>
              <h3 className="text-2xl font-elegant text-white mb-6">
                Booking Request
              </h3>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-900/20 border border-green-800 text-green-400 text-sm">
                  Thank you! Your booking request has been sent successfully. We
                  will be in touch soon.
                </div>
              )}
              {submitStatus === "error" && (
                <div className="mb-6 p-4 bg-red-900/20 border border-red-800 text-red-400 text-sm">
                  Oops! Something went wrong. Please try again later.
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-zinc-500 text-xs uppercase tracking-widest mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-red-700 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 text-xs uppercase tracking-widest mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-red-700 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 text-xs uppercase tracking-widest mb-2">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-red-700 transition-colors"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 text-xs uppercase tracking-widest mb-2">
                    Preferred Artist{" "}
                    <span className="text-zinc-600 normal-case tracking-normal ml-1">
                      (Optional)
                    </span>
                  </label>
                  <select
                    name="artist"
                    className="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-red-700 transition-colors appearance-none"
                  >
                    <option>No Preference</option>
                    <option>Elena Rostova</option>
                    <option>Marcus Vance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-500 text-xs uppercase tracking-widest mb-2">
                    Tattoo Description
                  </label>
                  <textarea
                    rows="4"
                    name="message"
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-red-700 transition-colors resize-none"
                    placeholder="Describe your idea, placement, and approximate size..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-red-700 text-white py-4 uppercase tracking-widest text-sm font-medium hover:bg-red-800 transition-colors mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending Request..." : "Submit Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-900 py-12 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <PenTool className="w-5 h-5 text-red-700" />
          <span className="text-xl font-elegant tracking-widest text-white uppercase">
            Moon Night Tattoo
          </span>
        </div>
        <div className="flex justify-center space-x-6 mb-8">
          <a
            href="#"
            className="text-zinc-500 hover:text-red-500 transition-colors"
          >
            <span className="sr-only">Instagram</span>
            <InstagramIcon className="w-5 h-5" />
          </a>
          <a
            href="mailto:moonnighttattoos@gmail.com"
            className="text-zinc-500 hover:text-red-500 transition-colors"
          >
            <span className="sr-only">Email</span>
            <Mail className="w-5 h-5" />
          </a>
        </div>
        <p className="text-zinc-600 text-sm font-light">
          &copy; {new Date().getFullYear()} Moon Night Tattoo Studio. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}
