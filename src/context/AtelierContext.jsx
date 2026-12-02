import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { PROPERTIES } from "../data/properties.js";
import { PROFESSIONALS } from "../data/services.js";
import { MATERIALS } from "../data/materials.js";
import { INITIAL_PROJECTS } from "../data/editorial.js";

const STORAGE_KEY = "atelier_property_state_v1";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        properties: parsed.properties || PROPERTIES,
        materials: parsed.materials || MATERIALS,
        wishlist: parsed.wishlist || [1, 2],
        cart: parsed.cart || [],
        orders: parsed.orders || [
          {
            id: "ATL-2026-881",
            date: "2026-11-28",
            items: [{ name: "Italian Cream Travertine Slab", quantity: 12, price: 685000 }],
            total: 8220000,
            status: "Delivered",
          },
        ],
        projects: parsed.projects || INITIAL_PROJECTS,
        visitRequests: parsed.visitRequests || [],
        quoteRequests: parsed.quoteRequests || [],
        contactMessages: parsed.contactMessages || [],
        user: parsed.user || {
          name: "Clara Wijaya",
          email: "clara@atelierproperty.id",
          phone: "+62 812-8890-441",
          role: "customer",
        },
      };
    }
  } catch {
    // ignore storage errors
  }

  return {
    properties: PROPERTIES,
    materials: MATERIALS,
    wishlist: [1, 2],
    cart: [],
    orders: [
      {
        id: "ATL-2026-881",
        date: "2026-11-28",
        items: [{ name: "Italian Cream Travertine Slab", quantity: 12, price: 685000 }],
        total: 8220000,
        status: "Delivered",
      },
    ],
    projects: INITIAL_PROJECTS,
    visitRequests: [],
    quoteRequests: [],
    contactMessages: [],
    user: {
      name: "Clara Wijaya",
      email: "clara@atelierproperty.id",
      phone: "+62 812-8890-441",
      role: "customer",
    },
  };
}

const AtelierContext = createContext(null);

export function AtelierProvider({ children }) {
  const [state, setState] = useState(loadState);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  // Wishlist
  function toggleWishlist(propertyId) {
    setState((prev) => {
      const exists = prev.wishlist.includes(propertyId);
      const next = exists
        ? prev.wishlist.filter((id) => id !== propertyId)
        : [...prev.wishlist, propertyId];
      showToast(exists ? "Removed from Wishlist" : "Saved to Wishlist");
      return { ...prev, wishlist: next };
    });
  }

  // Cart
  function addToCart(material, quantity = 1) {
    setState((prev) => {
      const existing = prev.cart.find((item) => item.id === material.id);
      const nextCart = existing
        ? prev.cart.map((item) =>
            item.id === material.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...prev.cart, { ...material, quantity }];
      return { ...prev, cart: nextCart };
    });
    showToast(`Added ${material.name} to cart`);
  }

  function updateCartQty(id, qty) {
    setState((prev) => ({
      ...prev,
      cart:
        qty <= 0
          ? prev.cart.filter((item) => item.id !== id)
          : prev.cart.map((item) =>
              item.id === id ? { ...item, quantity: qty } : item
            ),
    }));
  }

  function removeFromCart(id) {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.id !== id),
    }));
    showToast("Item removed from cart");
  }

  function placeOrder() {
    setState((prev) => {
      if (prev.cart.length === 0) return prev;
      const total = prev.cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const newOrder = {
        id: `ATL-2026-${Math.floor(100 + Math.random() * 900)}`,
        date: new Date().toISOString().slice(0, 10),
        items: prev.cart,
        total,
        status: "Confirmed",
      };
      return { ...prev, cart: [], orders: [newOrder, ...prev.orders] };
    });
    showToast("Material order confirmed!");
  }

  // Visits & Quotes & Contact
  function scheduleVisit(payload) {
    setState((prev) => ({
      ...prev,
      visitRequests: [
        { id: Date.now(), status: "Scheduled", ...payload },
        ...prev.visitRequests,
      ],
    }));
    showToast("Private viewing request sent!");
  }

  function requestQuote(payload) {
    setState((prev) => ({
      ...prev,
      quoteRequests: [
        { id: Date.now(), status: "Pending Review", ...payload },
        ...prev.quoteRequests,
      ],
    }));
    showToast("Quotation request sent!");
  }

  function sendContactMessage(payload) {
    setState((prev) => ({
      ...prev,
      contactMessages: [{ id: Date.now(), ...payload }, ...prev.contactMessages],
    }));
    showToast("Your message has been sent to Atelier Property.");
  }

  // Projects Management
  function createProject({ name, location, type, budgetTotal }) {
    const newProj = {
      id: Date.now(),
      name,
      location,
      type,
      status: "Planning",
      progress: 10,
      budgetTotal: Number(budgetTotal) || 500000000,
      rabItems: [
        { id: 1, category: "Initial Structure & Prep", planned: (Number(budgetTotal) || 500000000) * 0.5 },
      ],
      expenses: [],
      materialsChecklist: [
        { id: 1, name: "Site Survey & Soil Test", checked: false },
      ],
      timeline: [
        { id: 1, phase: "Design & Permits", period: "Month 1", status: "Active" },
      ],
      tasks: [{ id: 1, title: "Confirm architectural brief", done: false }],
      photos: [
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80",
      ],
    };
    setState((prev) => ({ ...prev, projects: [newProj, ...prev.projects] }));
    showToast("New project created!");
    return newProj.id;
  }

  function updateProject(projectId, updater) {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId ? updater(p) : p
      ),
    }));
  }

  // Listings & Materials Management (Dashboard)
  function addPropertyListing(item) {
    setState((prev) => ({
      ...prev,
      properties: [
        {
          ...item,
          id: Date.now(),
          featured: true,
          yearBuilt: 2026,
          features: ["Verified Listing", "Tropical Architecture"],
          images: [
            item.image ||
              "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
          ],
          agent: {
            name: prev.user?.name || "Atelier Advisor",
            role: "Property Owner",
            phone: prev.user?.phone || "+62 812-0000-000",
            email: prev.user?.email || "owner@atelierproperty.id",
          },
          coordinates: "-8.5069° S, 115.2625° E",
        },
        ...prev.properties,
      ],
    }));
    showToast("Property listing published!");
  }

  function addMaterialListing(item) {
    setState((prev) => ({
      ...prev,
      materials: [
        {
          ...item,
          id: Date.now(),
          image:
            item.image ||
            "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80",
          specs: ["Standard SNI", "Verified Store"],
          altOffers: [],
        },
        ...prev.materials,
      ],
    }));
    showToast("Material added to store catalog!");
  }

  // Auth & Profile
  function loginUser({ email, name, role }) {
    setState((prev) => ({
      ...prev,
      user: {
        name: name || email.split("@")[0],
        email,
        phone: "+62 812-8890-441",
        role: role || "customer",
      },
    }));
    showToast("Welcome back to Atelier Property");
  }

  function logoutUser() {
    setState((prev) => ({ ...prev, user: null }));
    showToast("Signed out");
  }

  function switchRole(role) {
    setState((prev) => ({
      ...prev,
      user: prev.user ? { ...prev.user, role } : { name: "Guest", email: "guest@atelierproperty.id", role },
    }));
  }

  function updateProfile(updates) {
    setState((prev) => ({
      ...prev,
      user: prev.user ? { ...prev.user, ...updates } : updates,
    }));
    showToast("Profile updated");
  }

  return (
    <AtelierContext.Provider
      value={{
        properties: state.properties,
        professionals: PROFESSIONALS,
        materials: state.materials,
        wishlist: state.wishlist,
        cart: state.cart,
        orders: state.orders,
        projects: state.projects,
        visitRequests: state.visitRequests,
        quoteRequests: state.quoteRequests,
        contactMessages: state.contactMessages,
        user: state.user,
        toast,
        showToast,
        toggleWishlist,
        addToCart,
        updateCartQty,
        removeFromCart,
        placeOrder,
        scheduleVisit,
        requestQuote,
        sendContactMessage,
        createProject,
        updateProject,
        addPropertyListing,
        addMaterialListing,
        loginUser,
        logoutUser,
        switchRole,
        updateProfile,
      }}
    >
      {children}
    </AtelierContext.Provider>
  );
}

export function useAtelier() {
  const ctx = useContext(AtelierContext);
  if (!ctx) {
    throw new Error("useAtelier must be used within AtelierProvider");
  }
  return ctx;
}
