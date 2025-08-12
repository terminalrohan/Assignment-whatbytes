import { Facebook, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--brand)] text-white mt-12">
      <div className="container-padded py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <p className="font-semibold mb-2">Filters</p>
          <p className="text-sm opacity-80">All</p>
        </div>
        <div>
          <p className="font-semibold mb-2">About Us</p>
          <p className="text-sm opacity-80">Contact</p>
        </div>
        <div>
          <p className="font-semibold mb-2">Follow Us</p>
          <div className="flex gap-3">
            <Facebook size={20} />
            <Twitter size={20} />
            <Instagram size={20} />
          </div>
        </div>
      </div>
      <div className="container-padded py-4 border-t border-white/20 text-sm opacity-90">
        © 2024 American
      </div>
    </footer>
  );
}


