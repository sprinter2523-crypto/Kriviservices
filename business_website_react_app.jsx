import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const metadata = {
  title: "My Business | Security, Manpower & Housekeeping Services",
  description:
    "Professional security, manpower, and housekeeping services for homes, offices, and industries."
};

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">My Business</h1>
        <div className="space-x-4">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/about" className="hover:text-blue-600">About</Link>
          <Link href="/services" className="hover:text-blue-600">Services</Link>
          <Link href="/contact" className="hover:text-blue-600">Contact</Link>
        </div>
      </nav>

      <main className="p-6">{children}</main>

      <footer className="bg-white mt-10 p-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} My Business. All rights reserved.
      </footer>
    </div>
  );
}

export function HomePage() {
  return (
    <Layout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2 className="text-4xl font-bold mb-4">Welcome to Our Business</h2>
        <p className="text-lg mb-6">
          We provide professional security, manpower, and housekeeping services.
        </p>
        <Button asChild>
          <Link href="/services">Explore Services</Link>
        </Button>
      </motion.div>
    </Layout>
  );
}

export function AboutPage() {
  return (
    <Layout>
      <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
        <h2 className="text-3xl font-bold mb-4">About Us</h2>
        <p>
          We are a trusted company delivering reliable manpower, security, and
          housekeeping solutions for businesses and homes. Our trained
          professionals ensure safety, cleanliness, and operational efficiency.
        </p>
      </motion.div>
    </Layout>
  );
}

export function ServicesPage() {
  const services = [
    { title: "Security Services", path: "/services/security" },
    { title: "Manpower Services", path: "/services/manpower" },
    { title: "Housekeeping Services", path: "/services/housekeeping" }
  ];

  return (
    <Layout>
      <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <h2 className="text-3xl font-bold mb-6">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.title} className="rounded-2xl shadow-md">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <Button asChild>
                  <Link href={service.path}>View Details</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </Layout>
  );
}

function PageTemplate({ title, description }) {
  return (
    <Layout>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <h2 className="text-3xl font-bold mb-4">{title}</h2>
        <p className="text-lg">{description}</p>
      </motion.div>
    </Layout>
  );
}

export function SecurityPage() {
  return (
    <PageTemplate
      title="Security Services"
      description="Professional guards, CCTV monitoring, and 24/7 protection for offices, homes, and events." 
    />
  );
}

export function ManpowerPage() {
  return (
    <PageTemplate
      title="Manpower Services"
      description="Skilled and unskilled manpower supply for industries, offices, and construction sites." 
    />
  );
}

export function HousekeepingPage() {
  return (
    <PageTemplate
      title="Housekeeping Services"
      description="Complete cleaning, maintenance, and facility management solutions for all spaces." 
    />
  );
}

export function ContactPage() {
  return (
    <Layout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2 className="text-3xl font-bold mb-4">Contact Us</h2>

        <form className="max-w-lg space-y-4">
          <input className="w-full border p-2 rounded" placeholder="Your Name" />
          <input className="w-full border p-2 rounded" placeholder="Email" />
          <textarea
            className="w-full border p-2 rounded"
            rows="4"
            placeholder="Message"
          />
          <Button type="submit">Send Message</Button>
        </form>
      </motion.div>
    </Layout>
  );
}
