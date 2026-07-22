// Notifications.jsx
import React from "react";
const Notifications = () => (
  <div className="page-wrapper max-w-2xl mx-auto">
    <h1 className="section-title mb-8">Notifications</h1>
    {[
      { icon: "📦", bg: "bg-blue-50",    msg: "Your order #A1B2C3 has been shipped!", time: "2 min ago",  unread: true  },
      { icon: "🐾", bg: "bg-emerald-50", msg: "New pet listings in your area",        time: "1 hr ago",   unread: true  },
      { icon: "🏷️", bg: "bg-orange-50",  msg: "30% off pet food this weekend",        time: "3 hrs ago",  unread: false },
      { icon: "⭐", bg: "bg-purple-50",  msg: "Pawsome Pet Store got a new review",   time: "5 hrs ago",  unread: false },
    ].map((n, i) => (
      <div key={i} className={`flex items-start gap-3 p-4 rounded-2xl mb-3 border ${n.unread ? "bg-emerald-50/60 border-emerald-100" : "bg-white border-slate-100"}`}>
        <div className={`w-10 h-10 ${n.bg} rounded-xl flex items-center justify-center text-lg flex-shrink-0`}>{n.icon}</div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-800">{n.msg}</p>
          <p className="text-xs text-slate-400 mt-0.5">{n.time}</p>
        </div>
        {n.unread && <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0 mt-1.5" />}
      </div>
    ))}
  </div>
);
export default Notifications;
