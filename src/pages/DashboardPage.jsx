import { useState } from "react";
import { Link } from "react-router-dom";
import { useAtelier } from "../context/AtelierContext.jsx";
import { formatIDR } from "../data/properties.js";

const ROLES = [
  { id: "customer", label: "Customer Dashboard" },
  { id: "owner", label: "Property Owner" },
  { id: "contractor", label: "Contractor / Worker" },
  { id: "store", label: "Building Store" },
  { id: "admin", label: "Admin Dashboard" },
];

export default function DashboardPage() {
  const {
    user,
    switchRole,
    updateProfile,
    properties,
    materials,
    professionals,
    wishlist,
    orders,
    projects,
    visitRequests,
    quoteRequests,
    addPropertyListing,
    addMaterialListing,
  } = useAtelier();

  const role = user?.role || "customer";
  const [profileForm, setProfileForm] = useState({
    name: user?.name || "Clara Wijaya",
    email: user?.email || "clara@atelierproperty.id",
    phone: user?.phone || "+62 812-8890-441",
  });

  const [newListing, setNewListing] = useState({
    title: "",
    location: "",
    type: "Tropical Villa",
    status: "For Sale",
    price: 7500000000,
    buildingArea: 320,
    landArea: 500,
    bedrooms: 3,
    bathrooms: 3,
    description: "New curated tropical property.",
  });

  const [newMat, setNewMat] = useState({
    name: "",
    category: "Tiles & Flooring",
    price: 250000,
    unit: "m²",
    storeName: "Atelier Partner Store",
    storeLocation: "Bali",
    stock: 100,
    description: "Verified architectural material.",
  });

  const savedProperties = properties.filter((p) => wishlist.includes(p.id));

  function handleSaveProfile(e) {
    e.preventDefault();
    updateProfile(profileForm);
  }

  function handlePublishProperty(e) {
    e.preventDefault();
    addPropertyListing({
      ...newListing,
      price: Number(newListing.price),
      buildingArea: Number(newListing.buildingArea),
      landArea: Number(newListing.landArea),
      bedrooms: Number(newListing.bedrooms),
      bathrooms: Number(newListing.bathrooms),
    });
    setNewListing({ ...newListing, title: "", location: "" });
  }

  function handlePublishMaterial(e) {
    e.preventDefault();
    addMaterialListing({
      ...newMat,
      price: Number(newMat.price),
      stock: Number(newMat.stock),
    });
    setNewMat({ ...newMat, name: "" });
  }

  return (
    <main className="paper-texture min-h-screen py-16 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
              Integrated Ecosystem Portal
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
              {ROLES.find((r) => r.id === role)?.label}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => switchRole(r.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  role === r.id
                    ? "bg-[#33394C] text-[#F3F0E7]"
                    : "bg-[#FAF8F3] border border-[#D6C7B0] text-[#77736F] hover:border-[#B85E40]"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Profile Management (All Roles) */}
        <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7">
          <h2 className="font-serif text-2xl text-[#2B2623] mb-4">
            Profile Management
          </h2>
          <form
            onSubmit={handleSaveProfile}
            className="grid grid-cols-1 sm:grid-cols-4 gap-4"
          >
            <input
              type="text"
              value={profileForm.name}
              onChange={(e) =>
                setProfileForm((p) => ({ ...p, name: e.target.value }))
              }
              className="px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
            />
            <input
              type="email"
              value={profileForm.email}
              onChange={(e) =>
                setProfileForm((p) => ({ ...p, email: e.target.value }))
              }
              className="px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
            />
            <input
              type="text"
              value={profileForm.phone}
              onChange={(e) =>
                setProfileForm((p) => ({ ...p, phone: e.target.value }))
              }
              className="px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
            />
            <button
              type="submit"
              className="py-2.5 rounded-xl bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
            >
              Save Profile
            </button>
          </form>
        </section>

        {/* Role-specific views */}
        {role === "customer" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-4">
              <h2 className="font-serif text-2xl text-[#2B2623]">
                Saved Properties ({savedProperties.length})
              </h2>
              {savedProperties.map((prop) => (
                <Link
                  key={prop.id}
                  to={`/properties/${prop.id}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0]/60 hover:border-[#B85E40]"
                >
                  <span className="font-medium text-sm text-[#2B2623]">
                    {prop.title}
                  </span>
                  <span className="text-xs text-[#B85E40] font-semibold">
                    {formatIDR(prop.price)}
                  </span>
                </Link>
              ))}
            </section>

            <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-4">
              <h2 className="font-serif text-2xl text-[#2B2623]">
                Material Order History ({orders.length})
              </h2>
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0]/60 text-sm"
                >
                  <div>
                    <strong className="block">{ord.id}</strong>
                    <span className="text-xs text-[#77736F]">{ord.date}</span>
                  </div>
                  <div className="text-right">
                    <strong className="block">
                      IDR {new Intl.NumberFormat("id-ID").format(ord.total)}
                    </strong>
                    <span className="text-xs text-[#B85E40]">{ord.status}</span>
                  </div>
                </div>
              ))}
            </section>
          </div>
        )}

        {role === "owner" && (
          <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-5">
            <h2 className="font-serif text-2xl text-[#2B2623]">
              Publish Property Listing
            </h2>
            <form
              onSubmit={handlePublishProperty}
              className="grid grid-cols-1 sm:grid-cols-4 gap-4"
            >
              <input
                type="text"
                required
                placeholder="Property Title"
                value={newListing.title}
                onChange={(e) =>
                  setNewListing((p) => ({ ...p, title: e.target.value }))
                }
                className="px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <input
                type="text"
                required
                placeholder="Location"
                value={newListing.location}
                onChange={(e) =>
                  setNewListing((p) => ({ ...p, location: e.target.value }))
                }
                className="px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <input
                type="number"
                required
                placeholder="Price (IDR)"
                value={newListing.price}
                onChange={(e) =>
                  setNewListing((p) => ({ ...p, price: e.target.value }))
                }
                className="px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <button
                type="submit"
                className="py-2.5 rounded-xl bg-[#B85E40] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
              >
                Publish Listing
              </button>
            </form>
            <p className="text-xs text-[#77736F]">
              Active Listings: {properties.length} · Visit Requests:{" "}
              {visitRequests.length}
            </p>
          </section>
        )}

        {role === "contractor" && (
          <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-4">
            <h2 className="font-serif text-2xl text-[#2B2623]">
              Service &amp; Quotation Requests ({quoteRequests.length})
            </h2>
            {quoteRequests.length === 0 ? (
              <p className="text-sm text-[#77736F]">
                No new quotation requests yet. Requests submitted on the
                Services page appear here.
              </p>
            ) : (
              quoteRequests.map((q) => (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                >
                  <strong>{q.name}</strong> · {q.professionalName} ({q.phone})
                  <p className="text-xs text-[#77736F] mt-1">{q.scope}</p>
                </div>
              ))
            )}
          </section>
        )}

        {role === "store" && (
          <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-5">
            <h2 className="font-serif text-2xl text-[#2B2623]">
              Add Building Material Product
            </h2>
            <form
              onSubmit={handlePublishMaterial}
              className="grid grid-cols-1 sm:grid-cols-4 gap-4"
            >
              <input
                type="text"
                required
                placeholder="Material Name"
                value={newMat.name}
                onChange={(e) =>
                  setNewMat((p) => ({ ...p, name: e.target.value }))
                }
                className="px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <input
                type="number"
                required
                placeholder="Price (IDR)"
                value={newMat.price}
                onChange={(e) =>
                  setNewMat((p) => ({ ...p, price: e.target.value }))
                }
                className="px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <input
                type="number"
                required
                placeholder="Stock"
                value={newMat.stock}
                onChange={(e) =>
                  setNewMat((p) => ({ ...p, stock: e.target.value }))
                }
                className="px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <button
                type="submit"
                className="py-2.5 rounded-xl bg-[#B85E40] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
              >
                Add Material
              </button>
            </form>
            <p className="text-xs text-[#77736F]">
              Total Catalog Items: {materials.length}
            </p>
          </section>
        )}

        {role === "admin" && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: "Verified Properties", val: properties.length },
              { label: "Registered Artisans", val: professionals.length },
              { label: "Material SKUs", val: materials.length },
              { label: "Active Projects", val: projects.length },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6"
              >
                <span className="text-xs text-[#77736F] block">
                  {stat.label}
                </span>
                <strong className="font-serif text-4xl text-[#2B2623] mt-1 block">
                  {stat.val}
                </strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
