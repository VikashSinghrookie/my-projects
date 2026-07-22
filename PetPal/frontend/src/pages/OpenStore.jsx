import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { requestStore } from "../api";
import { useAuth } from "../context/AuthContext";
import {
  Store,
 CheckCircle,
  MapPin,
  Phone,
  FileText,
} from "lucide-react";

const OpenStore = () => {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    category: [],
    description: "",

    address: "",
    city: "",
    state: "",
    pincode: "",
    landmark: "",
    mapLink: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const categories = [
    "Pets",
    "Pet Food",
    "Accessories",
    "Grooming",
    "Health",
    "Other",
  ];

  const set = (key) => (e) => {
    setForm((prev) => ({
      ...prev,
      [key]: e.target.value,
    }));

    setErrors({});
  };

  const validate = () => {
    const e = {};

    if (!form.name.trim()) e.name = "Store name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.state.trim()) e.state = "State is required";
    if (!form.description.trim())
      e.description = "Description is required";

    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errs = validate();

    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);

    try {
      const { data } = await requestStore(form);

      if (data?.success) {
        setSuccess(true);

        await refreshUser();

        setTimeout(() => navigate("/my-store"), 2000);
      } else {
        setErrors({
          api: data?.message ?? "Something went wrong.",
        });
      }
    } catch (err) {
      setErrors({
        api:
          err?.response?.data?.message ??
          "Something went wrong.",
      });
    }

    setLoading(false);
  };

  if (success)
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-5">
            <CheckCircle
              size={40}
              className="text-emerald-600"
            />
          </div>

          <h2 className="text-3xl font-black text-slate-900 mb-2">
            Store Created 🎉
          </h2>

          <p className="text-slate-500">
            Redirecting to your dashboard...
          </p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-white px-4 py-8 sm:py-10">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">

        {/* LEFT SIDE */}
        <div className="hidden lg:block sticky top-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-emerald-100 mb-6">
            <Store
              size={30}
              className="text-emerald-600"
            />
          </div>

          <h1 className="text-5xl font-black text-slate-900 leading-tight tracking-tight">
            Open Your <br />
            Pet Store
          </h1>

          <p className="mt-5 text-slate-500 text-[15px] leading-7 max-w-md">
            Start selling pet products, accessories,
            grooming items and services with your own
            online storefront on PetPal.
          </p>
{/* 
          <div className="mt-10 space-y-4">
            {[
              "Easy store setup",
              "Manage products easily",
              "Reach more customers",
              "Track orders instantly",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold">
                  ✓
                </div>

                <span className="text-sm text-slate-700 font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div> */}
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full">

          {/* MOBILE HEADER */}
          <div className="lg:hidden text-center mb-10">
            <div className="w-16 h-16 rounded-3xl bg-emerald-100 flex items-center justify-center mx-auto mb-5">
              <Store
                size={30}
                className="text-emerald-600"
              />
            </div>

            <h1 className="text-4xl font-black text-slate-900">
              Open Store
            </h1>

            <p className="text-slate-500 mt-3 text-sm">
              Start selling on PetPal
            </p>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8"
          >

            {/* API ERROR */}
            {errors.api && (
              <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {errors.api}
              </div>
            )}

            {/* STORE DETAILS */}
            <div>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center">
                  <Store
                    size={18}
                    className="text-emerald-600"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Store Details
                  </h3>

                  <p className="text-sm text-slate-500">
                    Basic business information
                  </p>
                </div>
              </div>

              <div className="space-y-5">

                {/* STORE NAME */}
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">
                    Store Name
                  </label>

                  <input
                    type="text"
                    value={form.name}
                    onChange={set("name")}
                    placeholder="e.g. Fluffy Paws Store"
                    className={`w-full h-12 px-4 rounded-2xl border bg-slate-50 text-sm outline-none transition
                    ${
                      errors.name
                        ? "border-red-300 bg-red-50"
                        : "border-slate-200 focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500"
                    }`}
                  />

                  {errors.name && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* PHONE */}
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                    <Phone size={15} />
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="+91 00000 00000"
                    className={`w-full h-12 px-4 rounded-2xl border bg-slate-50 text-sm outline-none transition
                    ${
                      errors.phone
                        ? "border-red-300 bg-red-50"
                        : "border-slate-200 focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500"
                    }`}
                  />

                  {errors.phone && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>

              </div>
            </div>

            {/* DIVIDER */}
            <div className="border-t border-slate-100 my-8" />

            {/* LOCATION */}
            <div>

              <div className="flex items-center justify-between flex-wrap gap-3 mb-5">

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center">
                    <MapPin
                      size={18}
                      className="text-emerald-600"
                    />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Store Location
                    </h3>

                    <p className="text-sm text-slate-500">
                      Add your business address
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="h-10 px-4 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition"
                >
                  Use Current Location
                </button>
              </div>

              <div className="space-y-5">

                {/* ADDRESS */}
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">
                    Full Address
                  </label>

                  <textarea
                    rows={3}
                    value={form.address}
                    onChange={set("address")}
                    placeholder="Shop no. 12, Rajpur Road..."
                    className={`w-full px-4 py-3 rounded-2xl border bg-slate-50 text-sm outline-none resize-none transition
                    ${
                      errors.address
                        ? "border-red-300 bg-red-50"
                        : "border-slate-200 focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500"
                    }`}
                  />

                  {errors.address && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.address}
                    </p>
                  )}
                </div>

                {/* GRID */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">
                      City
                    </label>

                    <input
                      type="text"
                      value={form.city}
                      onChange={set("city")}
                      placeholder="Dehradun"
                      className="w-full h-11 px-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm outline-none focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 transition"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">
                      State
                    </label>

                    <input
                      type="text"
                      value={form.state}
                      onChange={set("state")}
                      placeholder="Uttarakhand"
                      className="w-full h-11 px-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm outline-none focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 transition"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">
                      Pincode
                    </label>

                    <input
                      type="text"
                      value={form.pincode}
                      onChange={set("pincode")}
                      placeholder="248001"
                      className="w-full h-11 px-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm outline-none focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 transition"
                    />
                  </div>

                </div>

                {/* LANDMARK + MAP */}
                <div className="grid sm:grid-cols-2 gap-4">

                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">
                      Landmark
                    </label>

                    <input
                      type="text"
                      value={form.landmark}
                      onChange={set("landmark")}
                      placeholder="Near Clock Tower"
                      className="w-full h-11 px-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm outline-none focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 transition"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">
                      Google Maps Link
                    </label>

                    <input
                      type="url"
                      value={form.mapLink}
                      onChange={set("mapLink")}
                      placeholder="https://maps.google.com/..."
                      className="w-full h-11 px-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm outline-none focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 transition"
                    />
                  </div>

                </div>
              </div>
            </div>

            {/* DIVIDER */}
            <div className="border-t border-slate-100 my-8" />

            {/* CATEGORY */}
            <div>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center">
                  <Store
                    size={18}
                    className="text-emerald-600"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Categories
                  </h3>

                  <p className="text-sm text-slate-500">
                    Select your store categories
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {categories.map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => {
                      const exists =
                        form.category.includes(item);

                      setForm({
                        ...form,
                        category: exists
                          ? form.category.filter(
                              (c) => c !== item
                            )
                          : [...form.category, item],
                      });
                    }}
                    className={`px-4 h-11 rounded-2xl text-sm font-medium transition-all
                    ${
                      form.category.includes(item)
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* DIVIDER */}
            <div className="border-t border-slate-100 my-8" />

            {/* DESCRIPTION */}
            <div>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center">
                  <FileText
                    size={18}
                    className="text-emerald-600"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Description
                  </h3>

                  <p className="text-sm text-slate-500">
                    Tell customers about your store
                  </p>
                </div>
              </div>

              <textarea
                rows={5}
                value={form.description}
                onChange={set("description")}
                placeholder="Tell customers what makes your store special..."
                className={`w-full px-4 py-3 rounded-2xl border bg-slate-50 text-sm outline-none resize-none transition
                ${
                  errors.description
                    ? "border-red-300 bg-red-50"
                    : "border-slate-200 focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500"
                }`}
              />

              {errors.description && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.description}
                </p>
              )}
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-8 h-12 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-all"
            >
              {loading
                ? "Creating Store..."
                : "Create Store"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default OpenStore;