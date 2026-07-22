import React, { useEffect, useState, useCallback } from "react";
import { adminGetUsers, adminUpdateUserRole, adminDeleteUser } from "../../api";
import { Search, Trash2, ChevronLeft, ChevronRight } from "lucide-react";

const ROLE_COLORS = {
  admin:     "bg-red-900/50 text-red-400 border border-red-800",
  storeuser: "bg-purple-900/50 text-purple-400 border border-purple-800",
  user:      "bg-slate-800 text-slate-400 border border-slate-700",
};

const AdminUsers = () => {
  const [users,   setUsers]   = useState([]);
  const [total,   setTotal]   = useState(0);
  const [pages,   setPages]   = useState(1);
  const [page,    setPage]    = useState(1);
  const [search,  setSearch]  = useState("");
  const [loading, setLoading] = useState(true);
  const [confirm, setConfirm] = useState(null); // id to confirm delete

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await adminGetUsers({ page, limit: 15, search });
      if (data?.success) { setUsers(data.users); setTotal(data.total); setPages(data.pages); }
    } catch {}
    setLoading(false);
  }, [page, search]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [search]);

  const changeRole = async (id, role) => {
    try {
      const { data } = await adminUpdateUserRole(id, role);
      if (data?.success) setUsers(p => p.map(u => u._id === id ? data.user : u));
    } catch {}
  };

  const deleteUser = async (id) => {
    try {
      await adminDeleteUser(id);
      setUsers(p => p.filter(u => u._id !== id));
      setTotal(t => t - 1);
    } catch {}
    setConfirm(null);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black text-white">Users</h1>
          <p className="text-slate-500 text-sm mt-0.5">{total} total users</p>
        </div>
        <div className="relative">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          <input type="text" placeholder="Search name or email…" value={search} onChange={e => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition w-64" />
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-800/50">
              <tr>
                {["User", "Email", "Role", "Verified", "Joined", "Actions"].map(h => (
                  <th key={h} className="text-left text-[10px] font-black uppercase tracking-widest text-slate-500 px-5 py-3.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array(8).fill(0).map((_, i) => (
                  <tr key={i} className="border-t border-slate-800">
                    {Array(6).fill(0).map((__, j) => (
                      <td key={j} className="px-5 py-4"><div className="h-4 bg-slate-800 rounded animate-pulse" style={{ width: `${40 + j * 10}%` }} /></td>
                    ))}
                  </tr>
                ))
              ) : users.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-10 text-center text-slate-500">No users found.</td></tr>
              ) : users.map(u => (
                <tr key={u._id} className="border-t border-slate-800 hover:bg-slate-800/30 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-xs font-black flex-shrink-0">
                        {u.name?.[0]?.toUpperCase() ?? "?"}
                      </div>
                      <span className="font-semibold text-white">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400">{u.email}</td>
                  <td className="px-5 py-3.5">
                    <select value={u.role} onChange={e => changeRole(u._id, e.target.value)}
                      className={`text-[11px] font-bold px-2 py-1 rounded-lg cursor-pointer border-0 focus:outline-none ${ROLE_COLORS[u.role] ?? ROLE_COLORS.user}`}
                      style={{ background: "transparent" }}>
                      <option value="user">user</option>
                      <option value="storeuser">storeuser</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`badge text-[10px] ${u.isAccountVerified ? "bg-emerald-900/50 text-emerald-400" : "bg-slate-800 text-slate-500"}`}>
                      {u.isAccountVerified ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-500 text-xs whitespace-nowrap">
                    {new Date(u.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </td>
                  <td className="px-5 py-3.5">
                    {confirm === u._id ? (
                      <div className="flex items-center gap-2">
                        <button onClick={() => deleteUser(u._id)} className="text-xs font-bold text-red-400 hover:text-red-300">Confirm</button>
                        <button onClick={() => setConfirm(null)} className="text-xs text-slate-500 hover:text-white">Cancel</button>
                      </div>
                    ) : (
                      <button onClick={() => setConfirm(u._id)} className="text-slate-600 hover:text-red-400 transition"><Trash2 size={14} /></button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-800">
            <p className="text-xs text-slate-500">Page {page} of {pages} ({total} users)</p>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white disabled:opacity-40 transition">
                <ChevronLeft size={14} />
              </button>
              <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}
                className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white disabled:opacity-40 transition">
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
