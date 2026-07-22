import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { updateProfile, changePassword } from "../api";
import {
  User,
  Mail,
  Phone,
  Lock,
  CheckCircle,
  AlertCircle,
  Edit3,
} from "lucide-react";
import { Link } from "react-router-dom";

const Profile = () => {
  const { user, refreshUser } = useAuth();

  const [editing, setEditing] = useState(false);
  const [changePwd, setChangePwd] = useState(false);

  const [form, setForm] = useState({
    name: user?.name ?? "",
    phone: user?.phone ?? "",
    bio: user?.bio ?? "",
  });

  const [pwdForm, setPwdForm] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const [msg, setMsg] = useState({
    text: "",
    type: "",
  });

  const showMsg = (text, type) => {
    setMsg({ text, type });
    setTimeout(() => {
      setMsg({ text: "", type: "" });
    }, 3000);
  };

  const saveProfile = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const { data } = await updateProfile(form);

      if (data?.success) {
        await refreshUser();
        setEditing(false);
        showMsg("Profile updated successfully", "success");
      } else {
        showMsg(data?.message || "Failed to update profile", "error");
      }
    } catch {
      showMsg("Error updating profile", "error");
    }

    setLoading(false);
  };

  const savePassword = async (e) => {
    e.preventDefault();

    if (pwdForm.newPassword.length < 6) {
      showMsg("Password must be at least 6 characters", "error");
      return;
    }

    setLoading(true);

    try {
      const { data } = await changePassword(pwdForm);

      if (data?.success) {
        setPwdForm({
          currentPassword: "",
          newPassword: "",
        });

        setChangePwd(false);
        showMsg("Password updated successfully", "success");
      } else {
        showMsg(data?.message || "Failed to update password", "error");
      }
    } catch {
      showMsg("Error updating password", "error");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-3">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">
        My Profile
      </h1>

      { msg.text && (
        <div
          className={`mb-5 flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium ${
            msg.type === "success"
              ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
              : "bg-red-50 border border-red-200 text-red-600"
          }`}
        >
          {msg.type === "success" ? (
            <CheckCircle size={18} />
          ) : (
            <AlertCircle size={18} />
          )}
          {msg.text}
        </div>
      )}

      {/* Profile Header */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center text-white text-2xl font-bold">
            {user?.name?.[0]?.toUpperCase() || "U"}
          </div>

          <div className="flex-1">
            <h2 className="text-xl font-bold text-slate-900">
              {user?.name}
            </h2>

            <p className="text-sm text-slate-500">
              {user?.email}
            </p>

            <div className="flex items-center gap-3 mt-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                {user?.role || "user"}
              </span>

              {user?.isAccountVerified ? (
                <span className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
                  <CheckCircle size={14} />
                  Verified
                </span>
              ) : (
                <Link
                  to="/verify-otp"
                  className="text-xs text-amber-600 font-medium hover:underline"
                >
                  Verify Email
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Personal Info */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-lg">
              Personal Information
            </h2>

            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="flex items-center gap-1 px-3 py-2 text-sm border rounded-xl hover:bg-slate-50"
              >
                <Edit3 size={14} />
                Edit
              </button>
            )}
          </div>

          {editing ? (
            <form onSubmit={saveProfile} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-600">
                  Full Name
                </label>

                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                  className="w-full mt-1 h-11 px-4 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-600">
                  Phone
                </label>

                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: e.target.value,
                    })
                  }
                  className="w-full mt-1 h-11 px-4 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-600">
                  Bio
                </label>

                <textarea
                  rows="3"
                  value={form.bio}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      bio: e.target.value,
                    })
                  }
                  className="w-full mt-1 p-3 border rounded-xl"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-emerald-600 text-white h-11 rounded-xl font-medium hover:bg-emerald-700"
                >
                  {loading ? "Saving..." : "Save"}
                </button>

                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="flex-1 border h-11 rounded-xl font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              <InfoRow
                icon={<User size={16} />}
                label="Name"
                value={user?.name}
              />

              <InfoRow
                icon={<Mail size={16} />}
                label="Email"
                value={user?.email}
              />

              <InfoRow
                icon={<Phone size={16} />}
                label="Phone"
                value={user?.phone || "Not added"}
              />

              <InfoRow
                label="Bio"
                value={user?.bio || "No bio available"}
              />
            </div>
          )}
        </div>

        {/* Password */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="font-bold text-lg">
              Security
            </h2>

            {!changePwd && (
              <button
                onClick={() => setChangePwd(true)}
                className="px-3 py-2 border rounded-xl text-sm hover:bg-slate-50"
              >
                Change Password
              </button>
            )}
          </div>

          {changePwd ? (
            <form onSubmit={savePassword} className="space-y-4">
              <input
                type="password"
                placeholder="Current Password"
                value={pwdForm.currentPassword}
                onChange={(e) =>
                  setPwdForm({
                    ...pwdForm,
                    currentPassword: e.target.value,
                  })
                }
                className="w-full h-11 px-4 border rounded-xl"
              />

              <input
                type="password"
                placeholder="New Password"
                value={pwdForm.newPassword}
                onChange={(e) =>
                  setPwdForm({
                    ...pwdForm,
                    newPassword: e.target.value,
                  })
                }
                className="w-full h-11 px-4 border rounded-xl"
              />

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-emerald-600 text-white h-11 rounded-xl"
                >
                  Update
                </button>

                <button
                  type="button"
                  onClick={() => setChangePwd(false)}
                  className="flex-1 border h-11 rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="flex items-center gap-2 text-slate-500">
              <Lock size={16} />
              ••••••••
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ icon, label, value }) => (
  <div className="flex gap-3">
    {icon && <div className="text-slate-400 mt-1">{icon}</div>}

    <div>
      <p className="text-xs uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="text-sm font-medium text-slate-700">
        {value}
      </p>
    </div>
  </div>
);

export default Profile;