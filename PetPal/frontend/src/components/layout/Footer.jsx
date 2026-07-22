import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 pt-14 pb-8 mt-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-[11px] bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-[17px]">🐾</div>
            <span className="font-black text-[20px] text-white">Pet<span className="text-emerald-400">Pal</span></span>
          </div>
          <p className="text-sm leading-relaxed text-slate-500">Find your perfect companion. Adopt, shop, and connect with pet lovers near you.</p>
        </div>
        {[
          { title: "Explore", links: [["Pets", "/pet"], ["Products", "/products"], ["Stores", "/all-stores"], ["Blog", "/blog"]] },
          { title: "Account", links: [["Dashboard", "/dashboard"], ["Cart", "/cart"], ["Orders", "/orders"], ["Profile", "/profile"]] },
          { title: "Company", links: [["About", "#"], ["Careers", "#"], ["Privacy", "#"], ["Terms", "#"]] },
        ].map(({ title, links }) => (
          <div key={title}>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest text-[11px]">{title}</h4>
            <ul className="space-y-2.5">
              {links.map(([label, to]) => (
                <li key={label}><Link to={to} className="text-sm hover:text-emerald-400 transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs">© 2025 PetPal. Made with ❤️ for pets everywhere.</p>
        <div className="flex items-center gap-4">
          {["Twitter", "Instagram", "Facebook"].map(s => (
            <a key={s} href="#" className="text-xs hover:text-emerald-400 transition-colors">{s}</a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
