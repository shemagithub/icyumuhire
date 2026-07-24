import { Navbar } from "@/components/Navbar";
import { useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2, HardHat, Package, Phone, Truck, MapPin, Mail, ArrowUpRight } from "lucide-react";
import { COMPANY_NAME, COMPANY_SHORT, CONTACT_EMAIL } from "@/lib/brand";

// Assets
import heroImg from "@assets/generated_images/hero.jpg";
import nailsImg from "@assets/generated_images/nails.jpg";
import ironSheetsImg from "@assets/generated_images/iron_sheets.jpg";
import rebarImg from "@assets/generated_images/rebar.jpg";
import angleBarsImg from "@assets/generated_images/angle_bars.jpg";
import hollowSectionsImg from "@assets/generated_images/hollow_sections.jpg";
import steelPipesImg from "@assets/generated_images/steel_pipes.jpg";
import wireMeshImg from "@assets/generated_images/wire_mesh.jpg";
import aboutImg from "@assets/generated_images/about.jpg";
import truckImg from "@assets/generated_images/truck.jpg";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  // Handle dark mode class enforcement on mount since we want this site to be dark
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      <Navbar />

      {/* HERO SECTION */}
      <section id="hero" className="relative w-full h-[100dvh] flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-background/70 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10" />
          <img 
            src={heroImg} 
            alt="Steel mill" 
            className="w-full h-full object-cover object-center scale-105"
          />
        </motion.div>

        <div className="container mx-auto px-6 lg:px-12 relative z-20 pt-20">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="h-[2px] w-12 bg-primary" />
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">Industrial Grade Steel</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.95] mb-8"
            >
              {COMPANY_SHORT}
              <br />
              <span className="text-primary">LTD</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-foreground/70 max-w-2xl mb-12 font-medium leading-relaxed"
            >
              Heavyweight structural materials for contractors, builders, and visionaries.
              Supplying the raw strength behind tomorrow's infrastructure.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button 
                onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-3 group border border-primary"
              >
                View Catalog
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-transparent hover:bg-white/5 text-foreground px-8 py-4 font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-3 border border-border group"
              >
                Request Quote
              </button>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
        >
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-foreground/50 rotate-90 mb-8">Scroll</span>
          <div className="w-[1px] h-16 bg-border relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full h-1/2 bg-primary"
              animate={{ top: ["-50%", "100%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 lg:py-32 relative bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0"
            >
              <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4" />
              <img src={aboutImg} alt="Steel manufacturing" className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              <div className="absolute -bottom-8 -left-8 bg-background border border-border p-8 shadow-2xl">
                <p className="text-5xl font-black text-primary mb-2">25+</p>
                <p className="text-sm font-bold uppercase tracking-widest text-foreground/70">Years of<br/>Excellence</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-8">
                Raw Power. <br/>
                <span className="text-primary">Uncompromising Quality.</span>
              </h2>
              <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
                Since 1998, {COMPANY_NAME} has been the backbone of thousands of construction projects across the nation. We don't just sell metal; we provide the structural integrity that builders rely on.
              </p>
              <p className="text-lg text-foreground/70 mb-10 leading-relaxed">
                Our facilities operate with pinpoint precision, ensuring that every rebar, every iron sheet, and every angle bar meets rigorous industrial standards. When you build with {COMPANY_NAME}, you build for generations.
              </p>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                    <CheckCircle2 className="text-primary w-5 h-5" /> Verified Specs
                  </h4>
                  <p className="text-sm text-foreground/60">Every batch is tested for tensile strength and durability.</p>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                    <CheckCircle2 className="text-primary w-5 h-5" /> Scale Capacity
                  </h4>
                  <p className="text-sm text-foreground/60">Equipped to supply mega-projects without delay.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" className="py-24 lg:py-32 relative bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
          >
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-[2px] w-8 bg-primary" />
                <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">Our Inventory</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
                Industrial Materials
              </h2>
            </div>
            <button 
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="text-sm font-bold uppercase tracking-widest text-foreground hover:text-primary transition-colors flex items-center gap-2"
            >
              Download Full Catalog <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <ProductCard 
              title="Iron Sheets" 
              image={ironSheetsImg}
              description="Heavy-duty corrugated and flat roofing sheets for industrial and residential use."
              specs={["Gauge 28-32", "Galvanized", "Pre-painted"]}
            />
            <ProductCard 
              title="Steel Rebar" 
              image={rebarImg}
              description="High-tensile deformed steel reinforcing bars for concrete structures."
              specs={["8mm - 32mm", "Grade 460/500", "Cut to length"]}
            />
            <ProductCard 
              title="Angle Bars" 
              image={angleBarsImg}
              description="Structural L-shaped steel for framing, brackets, and construction."
              specs={["Equal/Unequal", "Mild Steel", "Various thicknesses"]}
            />
            <ProductCard 
              title="Hollow Sections" 
              image={hollowSectionsImg}
              description="Square and rectangular tubes for structural applications."
              specs={["SHS & RHS", "Wall: 1.2-6mm", "Cold formed"]}
            />
            <ProductCard 
              title="Steel Pipes" 
              image={steelPipesImg}
              description="Seamless and welded circular pipes for scaffolding and fluid transport."
              specs={["Class A/B/C", "Galvanized/Black", "1/2\" to 8\""]}
            />
            <ProductCard 
              title="Wire Mesh" 
              image={wireMeshImg}
              description="Welded steel fabric for concrete slab reinforcement."
              specs={["BRC Mesh", "A142, A193", "Standard rolls"]}
            />
            <ProductCard 
              title="Industrial Nails" 
              image={nailsImg}
              description="Bulk standard, roofing, and concrete nails for high-volume use."
              specs={["1\" to 6\"", "Galvanized", "Bulk 50kg boxes"]}
            />
            <div className="bg-card border border-border p-8 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-primary transition-colors">
              <div className="w-16 h-16 rounded-full border border-border flex items-center justify-center mb-6 group-hover:bg-primary group-hover:border-primary transition-all">
                <Package className="w-6 h-6 text-foreground group-hover:text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold uppercase mb-2">Custom Orders</h3>
              <p className="text-sm text-foreground/60 mb-6">Need specific cuts, grades, or massive bulk? We accommodate specialized structural needs.</p>
              <button 
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="text-primary font-bold uppercase text-sm tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all"
              >
                Inquire Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-us" className="py-24 lg:py-32 relative bg-card border-y border-border overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <img src={truckImg} alt="Background texture" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-card" />
        </div>
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-3xl mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6">
              The Contractor's <span className="text-primary">Choice</span>
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed">
              We know that in construction, time is money and quality is non-negotiable. 
              Our entire operation is optimized to keep your projects moving forward without friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Truck />}
              title="Rapid Logistics"
              desc="Our dedicated fleet ensures materials arrive at your site exactly when scheduled. No excuses, no downtime."
            />
            <FeatureCard 
              icon={<Package />}
              title="Massive Inventory"
              desc="We hold deep stock of all standard dimensions, meaning we can fulfill massive orders straight from our yard."
            />
            <FeatureCard 
              icon={<HardHat />}
              title="Expert Consultation"
              desc="Our sales engineers understand structural requirements and can help optimize your material list for cost and efficiency."
            />
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section id="stats" className="py-20 bg-primary text-primary-foreground relative">
        {/* Subtle noise texture */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}></div>
        
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-primary-foreground/20">
            <StatBox number="20+" label="Years Active" />
            <StatBox number="500+" label="Products in Stock" />
            <StatBox number="1.2M" label="Tons Delivered" />
            <StatBox number="1000+" label="B2B Clients" />
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 lg:py-32 relative bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-[2px] w-8 bg-primary" />
                <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">Get in Touch</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-8">
                Request a Quote
              </h2>
              <p className="text-foreground/70 mb-12 max-w-md">
                Send us your material requirements and our team will get back to you within 24 hours with a comprehensive quotation.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-card border border-border flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-wider mb-1">Call Us</h4>
                    <p className="text-foreground/70">+1 (800) 555-0198</p>
                    <p className="text-foreground/70">+1 (800) 555-0199</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-card border border-border flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-wider mb-1">Email Orders</h4>
                    <p className="text-foreground/70">{CONTACT_EMAIL}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-card border border-border flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-wider mb-1">Industrial Yard</h4>
                    <p className="text-foreground/70 max-w-[200px]">400 Heavy Industry Blvd,<br/>Steel City, SC 45002</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border p-8 lg:p-12 relative">
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary -translate-x-[2px] -translate-y-[2px]" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary translate-x-[2px] translate-y-[2px]" />
              
              <h3 className="text-2xl font-bold uppercase mb-8">Send Requirements</h3>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/70">Company Name</label>
                    <input type="text" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="e.g. Apex Builders" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/70">Contact Person</label>
                    <input type="text" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/70">Email Address</label>
                    <input type="email" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="john@apex.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/70">Phone Number</label>
                    <input type="tel" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="(555) 000-0000" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/70">Material Requirements / Message</label>
                  <textarea rows={4} className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="List products, quantities, and delivery location..."></textarea>
                </div>

                <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-3">
                  Submit Request
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0a0a0c] pt-20 pb-10 border-t border-border/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 bg-primary rotate-45 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 bg-background" />
                </div>
                <span className="text-lg font-bold tracking-widest uppercase text-white">
                  {COMPANY_SHORT}<span className="text-primary"> LTD</span>
                </span>
              </div>
              <p className="text-foreground/50 text-sm leading-relaxed mb-6">
                The premier supplier of heavy structural steel materials for contractors nationwide. Built on strength, delivered with precision.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider mb-6">Products</h4>
              <ul className="space-y-3 text-sm text-foreground/60">
                <li><a href="#products" className="hover:text-primary transition-colors">Iron Sheets</a></li>
                <li><a href="#products" className="hover:text-primary transition-colors">Steel Rebar</a></li>
                <li><a href="#products" className="hover:text-primary transition-colors">Angle Bars</a></li>
                <li><a href="#products" className="hover:text-primary transition-colors">Hollow Sections</a></li>
                <li><a href="#products" className="hover:text-primary transition-colors">Steel Pipes</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold uppercase tracking-wider mb-6">Company</h4>
              <ul className="space-y-3 text-sm text-foreground/60">
                <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#why-us" className="hover:text-primary transition-colors">Why Choose Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Quality Assurance</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold uppercase tracking-wider mb-6">Operating Hours</h4>
              <ul className="space-y-3 text-sm text-foreground/60">
                <li className="flex justify-between border-b border-border/30 pb-2">
                  <span>Mon - Fri:</span>
                  <span className="text-white">6:00 AM - 6:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-border/30 pb-2">
                  <span>Saturday:</span>
                  <span className="text-white">7:00 AM - 2:00 PM</span>
                </li>
                <li className="flex justify-between pb-2">
                  <span>Sunday:</span>
                  <span className="text-primary">Closed</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border/30 text-xs text-foreground/40 font-mono">
            <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Subcomponents

function ProductCard({ title, image, description, specs }: { title: string, image: string, description: string, specs: string[] }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group bg-card border border-border overflow-hidden hover:border-primary/50 transition-colors flex flex-col h-full"
    >
      <div className="relative h-56 overflow-hidden bg-muted">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
        />
        <div className="absolute top-4 right-4 z-20 w-8 h-8 bg-background border border-border flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight className="w-4 h-4 text-primary" />
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold uppercase mb-2">{title}</h3>
        <p className="text-sm text-foreground/60 mb-6 flex-1">{description}</p>
        <div className="space-y-2">
          {specs.map((spec, i) => (
            <div key={i} className="flex items-center gap-2 text-xs font-mono text-foreground/50">
              <div className="w-1 h-1 bg-primary rounded-full" />
              {spec}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="border border-border p-8 bg-background relative overflow-hidden group hover:border-primary transition-colors">
      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-150 group-hover:-rotate-12 transition-transform duration-700 pointer-events-none">
        <div className="w-32 h-32 text-primary">{icon}</div>
      </div>
      <div className="w-14 h-14 bg-card border border-border flex items-center justify-center text-primary mb-6 relative z-10">
        {icon}
      </div>
      <h3 className="text-xl font-bold uppercase mb-4 relative z-10">{title}</h3>
      <p className="text-foreground/60 text-sm leading-relaxed relative z-10">{desc}</p>
    </div>
  );
}

function StatBox({ number, label }: { number: string, label: string }) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-4">
      <div className="text-4xl md:text-5xl lg:text-6xl font-black mb-2 tracking-tighter">{number}</div>
      <div className="text-xs md:text-sm font-bold uppercase tracking-widest text-primary-foreground/80">{label}</div>
    </div>
  );
}
