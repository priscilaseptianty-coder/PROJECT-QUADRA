import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { PROPERTIES } from "../data/properties.js";
import { PROFESSIONALS } from "../data/services.js";
import { VENDORS } from "../data/vendors.js";
import { INITIAL_PROJECTS, TESTIMONIALS } from "../data/editorial.js";

const STORAGE_KEY = "atelier_property_state_v2";
const ADMIN_SESSION_KEY = "atelier_admin_auth_v1";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("atelier_property_state_v1");
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        properties: Array.isArray(parsed.properties) && parsed.properties.length > 0 ? parsed.properties : PROPERTIES,
        professionals:
          Array.isArray(parsed.professionals) && parsed.professionals.length > 0
            ? parsed.professionals
            : PROFESSIONALS,
        vendors:
          Array.isArray(parsed.vendors) && parsed.vendors.length > 0
            ? parsed.vendors
            : VENDORS,
        wishlist: parsed.wishlist || [1, 2],
        projects: parsed.projects || INITIAL_PROJECTS,
        testimonials:
          Array.isArray(parsed.testimonials) && parsed.testimonials.length > 0
            ? parsed.testimonials
            : TESTIMONIALS,
        visitRequests: parsed.visitRequests || [],
        quoteRequests: parsed.quoteRequests || [],
        vendorInquiries: parsed.vendorInquiries || [],
        architectConsults: parsed.architectConsults || [],
        legalBriefs: parsed.legalBriefs || [],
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
    professionals: PROFESSIONALS,
    vendors: VENDORS,
    wishlist: [1, 2],
    projects: INITIAL_PROJECTS,
    testimonials: TESTIMONIALS,
    visitRequests: [],
    quoteRequests: [],
    vendorInquiries: [],
    architectConsults: [],
    legalBriefs: [],
    contactMessages: [],
    user: {
      name: "Clara Wijaya",
      email: "clara@atelierproperty.id",
      phone: "+62 812-8890-441",
      role: "customer",
    },
  };
}

function loadAdminSession() {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

const AtelierContext = createContext(null);

export function AtelierProvider({ children }) {
  const [state, setState] = useState(loadState);
  const [adminAuthenticated, setAdminAuthenticated] = useState(loadAdminSession);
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

  // Visits, Quotes, Vendor Inquiries, Architect Consults, Legal Briefs & Contact
  function scheduleVisit(payload) {
    setState((prev) => ({
      ...prev,
      visitRequests: [
        { id: Date.now(), createdAt: new Date().toISOString().slice(0, 10), status: "Scheduled", ...payload },
        ...prev.visitRequests,
      ],
    }));
    showToast("Private viewing request sent!");
  }

  function requestQuote(payload) {
    setState((prev) => ({
      ...prev,
      quoteRequests: [
        { id: Date.now(), createdAt: new Date().toISOString().slice(0, 10), status: "Pending Review", ...payload },
        ...prev.quoteRequests,
      ],
    }));
    showToast("Quotation request sent!");
  }

  function requestVendorInquiry(payload) {
    setState((prev) => ({
      ...prev,
      vendorInquiries: [
        { id: Date.now(), createdAt: new Date().toISOString().slice(0, 10), status: "New Inquiry", ...payload },
        ...prev.vendorInquiries,
      ],
    }));
    showToast("Vendor inquiry sent!");
  }

  function requestArchitectConsult(payload) {
    setState((prev) => ({
      ...prev,
      architectConsults: [
        { id: Date.now(), createdAt: new Date().toISOString().slice(0, 10), status: "Requested", ...payload },
        ...prev.architectConsults,
      ],
    }));
    showToast("Architect consultation request confirmed!");
  }

  function requestLegalBrief(payload) {
    setState((prev) => ({
      ...prev,
      legalBriefs: [
        { id: Date.now(), createdAt: new Date().toISOString().slice(0, 10), status: "Under Review", ...payload },
        ...prev.legalBriefs,
      ],
    }));
    showToast("Legal & SHM brief request submitted!");
  }

  function sendContactMessage(payload) {
    setState((prev) => ({
      ...prev,
      contactMessages: [
        { id: Date.now(), createdAt: new Date().toISOString().slice(0, 10), status: "New", ...payload },
        ...prev.contactMessages,
      ],
    }));
    showToast("Your message has been sent to Atelier Property.");
  }

  function addTestimonial({ name, role, quote }) {
    const cleanName = name.trim();
    const cleanRole = role.trim() || "Verified Client";
    const cleanQuote = quote.trim();
    if (!cleanName || !cleanQuote) return;

    setState((prev) => ({
      ...prev,
      testimonials: [
        {
          id: Date.now(),
          name: cleanName,
          role: cleanRole,
          quote: cleanQuote,
        },
        ...(prev.testimonials || TESTIMONIALS),
      ],
    }));
    showToast("Thank you! Your testimonial has been published.");
  }

  // Admin Property Management
  function addPropertyListing(item) {
    setState((prev) => ({
      ...prev,
      properties: [
        {
          ...item,
          id: Date.now(),
          price: Number(item.price) || 0,
          buildingArea: Number(item.buildingArea) || 0,
          landArea: Number(item.landArea) || 0,
          bedrooms: Number(item.bedrooms) || 0,
          bathrooms: Number(item.bathrooms) || 0,
          featured: true,
          yearBuilt: Number(item.yearBuilt) || 2026,
          features: item.features?.length
            ? item.features
            : ["Verified Listing", "Tropical Architecture"],
          images: [
            item.image ||
              "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
          ],
          agent: {
            name: "Mahendra Putra",
            role: "Senior Architectural Advisor",
            phone: "+62 811-3890-221",
            email: "concierge@atelierproperty.id",
          },
          coordinates: "-8.5069° S, 115.2625° E",
        },
        ...prev.properties,
      ],
    }));
    showToast("Property listing published!");
  }

  function updatePropertyListing(propertyId, updates) {
    setState((prev) => ({
      ...prev,
      properties: prev.properties.map((p) =>
        p.id === propertyId
          ? {
              ...p,
              ...updates,
              price: Number(updates.price ?? p.price),
              buildingArea: Number(updates.buildingArea ?? p.buildingArea),
              landArea: Number(updates.landArea ?? p.landArea),
              bedrooms: Number(updates.bedrooms ?? p.bedrooms),
              bathrooms: Number(updates.bathrooms ?? p.bathrooms),
              images: updates.image
                ? [updates.image, ...(p.images || []).slice(1)]
                : p.images,
            }
          : p
      ),
    }));
    showToast("Property updated!");
  }

  function deletePropertyListing(propertyId) {
    setState((prev) => ({
      ...prev,
      properties: prev.properties.filter((p) => p.id !== propertyId),
    }));
    showToast("Property removed");
  }

  function togglePropertyStatus(propertyId) {
    setState((prev) => ({
      ...prev,
      properties: prev.properties.map((p) =>
        p.id === propertyId
          ? { ...p, status: p.status === "For Sale" ? "For Rent" : "For Sale" }
          : p
      ),
    }));
    showToast("Property status updated");
  }

  // Admin Services (Tukang) Management
  function addProfessionalListing(item) {
    setState((prev) => ({
      ...prev,
      professionals: [
        {
          id: Date.now(),
          name: item.name,
          category: item.category || "Building Worker",
          location: item.location || "Jakarta & Bali",
          experience: item.experience || "5 years",
          rating: 4.9,
          reviews: 1,
          completedProjects: 12,
          availability: { en: "Available Immediately", id: "Siap Mulai Segera" },
          responseTime: { en: "Within 2 hours", id: "Dalam 2 jam" },
          phone: item.phone || "+62 812-0000-000",
          estimatedRate: item.estimatedRate || "IDR 250.000 / day",
          bio: { en: item.bio, id: item.bio },
          specialties: {
            en: [item.specialty || "General Construction & Finishing"],
            id: [item.specialty || "Konstruksi & Finishing Umum"],
          },
          portfolio: [item.portfolioItem || "Residential Project"],
          avatar:
            item.avatar ||
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
        },
        ...prev.professionals,
      ],
    }));
    showToast("Artisan / worker added!");
  }

  function updateProfessionalListing(proId, updates) {
    setState((prev) => ({
      ...prev,
      professionals: prev.professionals.map((p) =>
        p.id === proId
          ? {
              ...p,
              ...updates,
              bio:
                typeof updates.bio === "string"
                  ? { en: updates.bio, id: updates.bio }
                  : updates.bio || p.bio,
              availability:
                typeof updates.availability === "string"
                  ? { en: updates.availability, id: updates.availability }
                  : updates.availability || p.availability,
            }
          : p
      ),
    }));
    showToast("Artisan profile updated!");
  }

  function deleteProfessionalListing(proId) {
    setState((prev) => ({
      ...prev,
      professionals: prev.professionals.filter((p) => p.id !== proId),
    }));
    showToast("Artisan removed");
  }

  // Admin Vendors Management
  function addVendorListing(item) {
    setState((prev) => ({
      ...prev,
      vendors: [
        {
          id: Date.now(),
          name: item.name,
          categoryId: item.categoryId || "lighting",
          categoryLabel: item.categoryLabel || { en: "Lighting & Lamps", id: "Lampu & Pencahayaan" },
          tagline: { en: item.tagline, id: item.tagline },
          location: item.location || "Jakarta",
          serviceAreas: { en: item.serviceAreas || "Jabodetabek & Bali", id: item.serviceAreas || "Jabodetabek & Bali" },
          established: Number(item.established) || 2020,
          rating: 4.9,
          reviews: 1,
          minOrder: { en: item.minOrder || "1 project batch", id: item.minOrder || "1 paket proyek" },
          leadTime: { en: item.leadTime || "7 – 14 business days", id: item.leadTime || "7 – 14 hari kerja" },
          warranty: { en: item.warranty || "2-year supplier warranty", id: item.warranty || "Garansi vendor 2 tahun" },
          certifications: ["Verified Atelier Partner"],
          description: { en: item.description || item.tagline, id: item.description || item.tagline },
          highlights: {
            en: ["Custom project quotation available", "Nationwide shipping support"],
            id: ["Tersedia penawaran khusus proyek", "Mendukung pengiriman antar kota"],
          },
          catalog: [
            {
              name: item.sampleProduct || "Signature Architectural Series",
              spec: item.sampleSpec || "Custom specification upon order",
              priceRange: item.samplePrice || "IDR 350.000 – 1.500.000",
            },
          ],
          referenceProjects: ["Atelier Curated Residence"],
          contact: {
            phone: item.phone || "+62 21 7000 123",
            whatsapp: item.whatsapp || "+62 812-0000-123",
            email: item.email || "partner@atelierproperty.id",
            showroom: item.location || "Jakarta",
          },
          image:
            item.image ||
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
        },
        ...prev.vendors,
      ],
    }));
    showToast("Vendor added to directory!");
  }

  function updateVendorListing(vendorId, updates) {
    setState((prev) => ({
      ...prev,
      vendors: prev.vendors.map((v) =>
        v.id === vendorId
          ? {
              ...v,
              ...updates,
              established: Number(updates.established ?? v.established),
              tagline:
                typeof updates.tagline === "string"
                  ? { en: updates.tagline, id: updates.tagline }
                  : updates.tagline || v.tagline,
              description:
                typeof updates.description === "string"
                  ? { en: updates.description, id: updates.description }
                  : updates.description || v.description,
              leadTime:
                typeof updates.leadTime === "string"
                  ? { en: updates.leadTime, id: updates.leadTime }
                  : updates.leadTime || v.leadTime,
              minOrder:
                typeof updates.minOrder === "string"
                  ? { en: updates.minOrder, id: updates.minOrder }
                  : updates.minOrder || v.minOrder,
              warranty:
                typeof updates.warranty === "string"
                  ? { en: updates.warranty, id: updates.warranty }
                  : updates.warranty || v.warranty,
            }
          : v
      ),
    }));
    showToast("Vendor updated!");
  }

  function deleteVendorListing(vendorId) {
    setState((prev) => ({
      ...prev,
      vendors: prev.vendors.filter((v) => v.id !== vendorId),
    }));
    showToast("Vendor removed");
  }

  // Inquiry & Testimonial Management (Admin)
  function updateInquiryStatus(channelKey, inquiryId, status) {
    setState((prev) => {
      const list = prev[channelKey];
      if (!Array.isArray(list)) return prev;
      return {
        ...prev,
        [channelKey]: list.map((item) =>
          item.id === inquiryId ? { ...item, status } : item
        ),
      };
    });
    showToast("Inquiry status updated");
  }

  function deleteInquiry(channelKey, inquiryId) {
    setState((prev) => {
      const list = prev[channelKey];
      if (!Array.isArray(list)) return prev;
      return {
        ...prev,
        [channelKey]: list.filter((item) => item.id !== inquiryId),
      };
    });
    showToast("Inquiry removed");
  }

  function deleteTestimonial(testimonialId) {
    setState((prev) => ({
      ...prev,
      testimonials: (prev.testimonials || TESTIMONIALS).filter(
        (tItem) => tItem.id !== testimonialId
      ),
    }));
    showToast("Testimonial removed");
  }

  // Projects Management (kept for backward compatibility)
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
      materialsChecklist: [{ id: 1, name: "Site Survey & Soil Test", checked: false }],
      timeline: [{ id: 1, phase: "Design & Permits", period: "Month 1", status: "Active" }],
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
      projects: prev.projects.map((p) => (p.id === projectId ? updater(p) : p)),
    }));
  }

  // Auth & Admin
  function loginAdmin(email, password) {
    const valid =
      email.trim().toLowerCase() === "projectquadra@gmail.com" &&
      password === "quadragokil";
    if (valid) {
      setAdminAuthenticated(true);
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
      } catch {
        // ignore
      }
      showToast("Signed in to Admin Console");
    }
    return valid;
  }

  function logoutAdmin() {
    setAdminAuthenticated(false);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
    showToast("Signed out of Admin Console");
  }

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
        professionals: state.professionals,
        vendors: state.vendors,
        wishlist: state.wishlist,
        projects: state.projects,
        testimonials: state.testimonials || TESTIMONIALS,
        visitRequests: state.visitRequests,
        quoteRequests: state.quoteRequests,
        vendorInquiries: state.vendorInquiries,
        architectConsults: state.architectConsults,
        legalBriefs: state.legalBriefs,
        contactMessages: state.contactMessages,
        user: state.user,
        adminAuthenticated,
        toast,
        showToast,
        toggleWishlist,
        scheduleVisit,
        requestQuote,
        requestVendorInquiry,
        requestArchitectConsult,
        requestLegalBrief,
        sendContactMessage,
        addTestimonial,
        createProject,
        updateProject,
        addPropertyListing,
        updatePropertyListing,
        deletePropertyListing,
        togglePropertyStatus,
        addProfessionalListing,
        updateProfessionalListing,
        deleteProfessionalListing,
        addVendorListing,
        updateVendorListing,
        deleteVendorListing,
        updateInquiryStatus,
        deleteInquiry,
        deleteTestimonial,
        loginAdmin,
        logoutAdmin,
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
