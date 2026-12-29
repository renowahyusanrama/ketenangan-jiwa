// js/events_feed.js - render list event di halaman utama dari Firestore + pencarian & filter

import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  where,
  orderBy,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { EVENT_SEED_DATA } from "./events_seed_data.js";

const firebaseConfig = {
  apiKey: "AIzaSyCoa_Ioa-Gp9TnL5eke6fwTkfQGkbWGJBw",
  authDomain: "pengajian-online.firebaseapp.com",
  projectId: "pengajian-online",
  storageBucket: "pengajian-online.firebasestorage.app",
  messagingSenderId: "965180253441",
  appId: "1:965180253441:web:f03f6cb969e422fd7e2700",
  measurementId: "G-YJ81SDXM5E",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

const cardsEl = document.getElementById("eventCards");
const searchInput = document.getElementById("eventSearch");
const filterSelect = document.getElementById("eventFilter");
const emptyState = document.getElementById("eventEmptyState");

let allEvents = [];

if (cardsEl) {
  loadEvents().catch((err) => {
    console.error(err);
    cardsEl.innerHTML = '<p class="muted">Gagal memuat event.</p>';
  });
}

function formatCurrency(amount) {
  const n = Number(amount) || 0;
  if (!n) return "Gratis";
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(n);
}

function isEventSoldOut(event) {
  if (!event) return false;
  if (event.soldOut === true || event.isSoldOut === true || event.ticketClosed === true) return true;
  const statusText = (event.ticketStatus || event.salesStatus || event.registrationStatus || "")
    .toString()
    .toLowerCase();
  if (["sold_out", "soldout", "closed"].includes(statusText)) return true;

  const capacity = Number(event.capacity || 0);
  const seatsUsed = Number(event.seatsUsed || 0);
  if (capacity > 0 && seatsUsed >= capacity) return true;

  const quotaRegular = Number(event.quotaRegular || 0);
  const quotaVip = Number(event.quotaVip || 0);
  const seatsUsedRegular = Number(event.seatsUsedRegular || 0);
  const seatsUsedVip = Number(event.seatsUsedVip || 0);
  const soldOutRegular = quotaRegular > 0 && seatsUsedRegular >= quotaRegular;
  const soldOutVip = quotaVip > 0 && seatsUsedVip >= quotaVip;
  const priceVip = event.priceVip != null ? Number(event.priceVip) : 0;
  const hasVip = priceVip > 0 || quotaVip > 0;
  return hasVip ? soldOutRegular && soldOutVip : soldOutRegular;
}

async function loadEvents() {
  cardsEl.innerHTML = '<p class="muted">Memuat event...</p>';
  const ref = collection(db, "events");
  let snap;
  try {
    const q = query(ref, where("status", "==", "published"), orderBy("updatedAt", "desc"));
    snap = await getDocs(q);
  } catch (err) {
    console.warn("Fallback load events (tanpa orderBy):", err?.message);
    try {
      const q = query(ref, where("status", "==", "published"));
      snap = await getDocs(q);
    } catch (err2) {
      console.warn("Fallback ke seed lokal:", err2?.message);
      snap = null;
    }
  }

  if (!snap || snap.empty) {
    allEvents = EVENT_SEED_DATA.slice();
  } else {
    allEvents = [];
    snap.forEach((d) => allEvents.push({ id: d.id, ...d.data() }));
  }

  applyFilter();
}

function matchesQuery(event) {
  const term = (searchInput?.value || "").toString().trim().toLowerCase();
  if (!term) return true;
  const haystack = [
    event.title,
    event.tagline,
    event.description,
    event.speaker,
    event.category,
    event.location,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return haystack.includes(term);
}

function matchesCategory(event) {
  const cat = (filterSelect?.value || "").toString().trim();
  if (!cat) return true;
  return (event.category || "").toString().toLowerCase() === cat.toLowerCase();
}

function currentFilteredEvents() {
  return allEvents.filter((e) => matchesQuery(e) && matchesCategory(e));
}

function applyFilter() {
  const list = currentFilteredEvents();
  renderList(list);

  if (!allEvents.length) return;

  if (emptyState) {
    emptyState.classList.toggle("hidden", list.length > 0);
  }
  cardsEl.classList.toggle("is-empty", list.length === 0);
}

function renderList(data) {
  const list = Array.isArray(data) ? data : [];
  if (!list.length) {
    cardsEl.innerHTML = '<p class="muted">Belum ada event yang dipublikasikan.</p>';
    if (typeof window.refreshEventSlider === "function") {
      window.refreshEventSlider();
    }
    return;
  }
  cardsEl.innerHTML = list
    .map((e) => {
      const slug = e.slug || e.id;
      const soldOut = isEventSoldOut(e);
      return `
        <article class="card">
          <div class="card-media${soldOut ? " has-sold-out" : ""}">
            <img src="${e.imageUrl || "./images/placeholder.jpg"}" alt="${e.title || ""}" loading="lazy" decoding="async" />
            ${soldOut ? '<span class="sold-out-badge">SOLD OUT</span>' : ""}
            ${e.category ? `<span class="chip chip-green">${e.category}</span>` : ""}
          </div>
          <div class="card-body">
            <h3>${e.title || "-"}</h3>
            <p>${e.tagline || e.description || ""}</p>
            <ul class="meta">
              <li><svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg> ${e.schedule || ""} ${e.time || ""}</li>
              <li><svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg> ${e.location || ""}</li>
              ${e.speaker ? `<li><svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> ${e.speaker}</li>` : ""}
            </ul>
            <div class="card-footer">
              <a href="event-detail.html?event=${slug}" class="btn btn-primary">Daftar</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
  if (typeof window.refreshEventSlider === "function") {
    window.refreshEventSlider();
  }
}

searchInput?.addEventListener("input", applyFilter);
filterSelect?.addEventListener("change", applyFilter);