import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import { BLOGS } from "../data/staticData";

const BLOG_CONTENT = {
  1: `Bringing home a new pet is one of life's most exciting moments. But it can also feel overwhelming if you're not prepared. Here are 10 essential tips every first-time pet owner should know.\n\n**1. Pet-proof your home.** Before your new companion arrives, get down on their level and look for hazards — loose wires, toxic plants, small objects they could swallow, and escape routes.\n\n**2. Visit the vet early.** Schedule a vet appointment within the first week. Get a baseline health checkup, vaccinations schedule, and ask about diet, exercise, and preventive care.\n\n**3. Establish a routine.** Pets thrive on consistency. Set fixed times for feeding, walks, play, and sleep. A routine reduces anxiety and speeds up training.\n\n**4. Invest in quality food.** Don't cut corners on nutrition. Read ingredient labels, choose age-appropriate food, and ask your vet for recommendations.\n\n**5. Create a safe space.** Give your pet their own corner — a crate, bed, or quiet room — where they can retreat when they feel overwhelmed.\n\n**6. Start training immediately.** Basic commands like sit, stay, and come are not just tricks — they're safety tools. Positive reinforcement works best for most animals.\n\n**7. Socialize early.** Exposure to different people, animals, sounds, and environments during the first few months builds a confident, well-adjusted pet.\n\n**8. Keep up with grooming.** Regular brushing, nail trimming, ear cleaning, and dental care prevent discomfort and costly vet bills down the road.\n\n**9. Budget for the unexpected.** Pet emergencies happen. Set aside an emergency fund or consider pet insurance before you actually need it.\n\n**10. Be patient.** Adjusting to a new home takes time. Your pet may seem scared or act out at first. Consistency, calm energy, and love will win them over.`,
};

const BlogDetails = () => {
  const { id } = useParams();
  const blog = BLOGS.find(b => String(b.id) === String(id));

  if (!blog) return (
    <div className="page-wrapper text-center py-20">
      <p className="text-slate-500 mb-4">Article not found.</p>
      <Link to="/blog" className="btn-primary">Back to Blog</Link>
    </div>
  );

  const content = BLOG_CONTENT[blog.id] || blog.desc;
  const related = BLOGS.filter(b => b.id !== blog.id && b.tag === blog.tag).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero image */}
      <div className="relative h-72 sm:h-96 overflow-hidden">
        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-3xl mx-auto px-4 pb-8">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-4 transition"><ArrowLeft size={14} />All Articles</Link>
          <span className="badge bg-emerald-500/90 text-white mb-3 block w-fit">{blog.tag}</span>
          <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">{blog.title}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="card p-8 mb-10">
          <div className="flex items-center gap-4 text-xs text-slate-400 mb-6 pb-4 border-b border-slate-100">
            <span className="flex items-center gap-1.5"><Clock size={12} />5 min read</span>
            <span className="flex items-center gap-1.5"><Tag size={12} />{blog.tag}</span>
          </div>
          <div className="prose prose-slate max-w-none text-sm leading-relaxed text-slate-700 space-y-4">
            {content.split("\n\n").map((para, i) => (
              <p key={i} className={para.startsWith("**") ? "font-bold text-slate-900" : ""}>
                {para.replace(/\*\*/g, "")}
              </p>
            ))}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="text-lg font-black text-slate-900 mb-4">Related Articles</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map(b => (
                <Link key={b.id} to={`/blog/${b.id}`} className="group card overflow-hidden hover:-translate-y-0.5 transition-all">
                  <div className="h-32 overflow-hidden">
                    <img src={b.image} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-bold text-slate-800 leading-snug group-hover:text-emerald-700 transition-colors">{b.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogDetails;
