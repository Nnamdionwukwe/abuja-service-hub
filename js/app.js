// Abuja Service Hub – App Logic

const services = [
  {
    id: "housing",
    icon: "🏠",
    title: "Housing & Rentals",
    short: "Affordable and mid-range rentals are in short supply. Highest search pressure in Apo, Lugbe, Lokogoma.",
    tag: "Highest demand",
    tagClass: "hot",
    details: `
      <h2>🏠 Housing & Rentals</h2>
      <p class="tag hot">Highest search-to-listing ratio</p>
      <p>Abuja faces an estimated 1.7 million unit housing deficit. Luxury stock exists, but mid-market and affordable options (especially 1–2 bedroom) are scarce relative to search volume.</p>
      <h3>Hottest districts (recent data)</h3>
      <ul>
        <li><strong>Apo</strong> — ~30.6 searches per live rental listing</li>
        <li><strong>Lugbe District</strong> — ~23.3 searches per listing</li>
        <li><strong>Lokogoma</strong> — ~21 searches per listing</li>
        <li>Also elevated: Idu, Karu, Kubwa, Gudu, Wuse, Galadimawa</li>
      </ul>
      <h3>What people are looking for</h3>
      <p>1-bedroom and 2-bedroom units in the mid-budget range. Many searches return zero results in key bands.</p>
      <h3>Related opportunities</h3>
      <p>Serviced apartments / short-lets, property management, affordable housing development, rent-to-own models.</p>
      <button class="btn btn-primary" onclick="closeModal('serviceModal'); document.getElementById('contact').scrollIntoView({behavior:'smooth'}); document.getElementById('service').value='housing';">Request help finding a place</button>
    `
  },
  {
    id: "solar",
    icon: "☀️",
    title: "Solar & Energy Solutions",
    short: "Unreliable grid + high generator costs = strong demand for quality solar installations and hybrid systems.",
    tag: "Fast growing",
    tagClass: "",
    details: `
      <h2>☀️ Solar & Energy Solutions</h2>
      <p>Persistent power challenges and rising diesel/petrol costs have made solar one of the fastest-growing categories in Abuja. Homes, estates, offices, malls and institutions are switching.</p>
      <h3>Who is buying</h3>
      <ul>
        <li>Premium residential estates and private homes</li>
        <li>Commercial buildings and shopping centres</li>
        <li>Government, diplomatic and NGO facilities</li>
        <li>SMEs looking to cut generator costs</li>
      </ul>
      <h3>What is in demand</h3>
      <p>Quality hybrid solar systems, inverters, battery storage, professional installation and reliable after-sales support. Trust and workmanship matter — many buyers have been burned by poor installations.</p>
      <button class="btn btn-primary" onclick="closeModal('serviceModal'); document.getElementById('contact').scrollIntoView({behavior:'smooth'}); document.getElementById('service').value='solar';">Find a solar provider</button>
    `
  },
  {
    id: "cleaning",
    icon: "🧹",
    title: "Professional Cleaning",
    short: "Dual-income households and new estates drive rising demand for reliable residential and commercial cleaning.",
    tag: "Untapped potential",
    tagClass: "",
    details: `
      <h2>🧹 Professional Cleaning Services</h2>
      <p>Urbanisation, expanding estates and more dual-income professional households mean many families no longer rely solely on traditional house helps. Scheduled professional cleaning is growing fast.</p>
      <h3>Strong segments</h3>
      <ul>
        <li>Residential / apartment deep cleans and recurring service</li>
        <li>Office and commercial contracts</li>
        <li>Post-construction cleaning for new buildings and estates</li>
        <li>Premium / executive cleaning in Maitama, Asokoro, Wuse 2 etc.</li>
      </ul>
      <p>Quality, reliability and trust (background checks, insurance) are key differentiators.</p>
      <button class="btn btn-primary" onclick="closeModal('serviceModal'); document.getElementById('contact').scrollIntoView({behavior:'smooth'}); document.getElementById('service').value='cleaning';">Request cleaning service</button>
    `
  },
  {
    id: "logistics",
    icon: "📦",
    title: "Logistics & Delivery",
    short: "E-commerce, corporate and satellite-town demand outpaces organised last-mile capacity outside the core.",
    tag: "Under-served zones",
    tagClass: "",
    details: `
      <h2>📦 Logistics & Delivery</h2>
      <p>Abuja’s government, corporate, NGO and e-commerce activity creates steady demand for reliable same-day, express and inter-state logistics. Satellite towns are particularly under-served compared with central districts.</p>
      <h3>Key needs</h3>
      <ul>
        <li>Same-day and next-day last-mile delivery</li>
        <li>Corporate courier and document services</li>
        <li>E-commerce fulfilment</li>
        <li>Warehouse / storage near key corridors</li>
        <li>Reliable service into Kubwa, Lugbe, Nyanya, Karu and similar areas</li>
      </ul>
      <p>Challenges include traffic, addressing, fuel costs and security in some zones — operators who solve these win loyalty.</p>
      <button class="btn btn-primary" onclick="closeModal('serviceModal'); document.getElementById('contact').scrollIntoView({behavior:'smooth'}); document.getElementById('service').value='logistics';">Find logistics support</button>
    `
  },
  {
    id: "education",
    icon: "📚",
    title: "Quality Education & Training",
    short: "Demand for reliable private schools and professional training continues to exceed quality supply in growing areas.",
    tag: "Persistent gap",
    tagClass: "",
    details: `
      <h2>📚 Quality Education & Training</h2>
      <p>Parents and professionals in Abuja consistently seek quality education options. Public capacity constraints and fee pressure create ongoing demand for good private schools (especially nursery/primary in expanding residential zones) and practical professional training.</p>
      <h3>Opportunities</h3>
      <ul>
        <li>Quality nursery and primary schools in Phase 2 and satellite growth areas</li>
        <li>After-school and tutoring support</li>
        <li>Professional certification, coding and skills programmes</li>
        <li>Executive and corporate training</li>
      </ul>
      <button class="btn btn-primary" onclick="closeModal('serviceModal'); document.getElementById('contact').scrollIntoView({behavior:'smooth'}); document.getElementById('service').value='education';">Enquire about education options</button>
    `
  },
  {
    id: "healthcare",
    icon: "🏥",
    title: "Private Healthcare",
    short: "Growing population and income base + public system strain = demand for quality private clinics and diagnostics.",
    tag: "Steady demand",
    tagClass: "",
    details: `
      <h2>🏥 Private Healthcare</h2>
      <p>Abuja’s expanding population and relatively higher income base support strong demand for quality private healthcare. Public facilities often face bed and manpower pressure, pushing many towards private options.</p>
      <h3>In-demand services</h3>
      <ul>
        <li>Diagnostic laboratories</li>
        <li>Specialist clinics</li>
        <li>Dental practices</li>
        <li>Physiotherapy and wellness</li>
        <li>Fertility services</li>
      </ul>
      <button class="btn btn-primary" onclick="closeModal('serviceModal'); document.getElementById('contact').scrollIntoView({behavior:'smooth'}); document.getElementById('service').value='healthcare';">Find private healthcare</button>
    `
  },
  {
    id: "security",
    icon: "🔒",
    title: "Security Services",
    short: "Premium residential and commercial areas maintain strong demand for private security and smart systems.",
    tag: "Premium focus",
    tagClass: "",
    details: `
      <h2>🔒 Security Services</h2>
      <p>High-value residential estates and commercial properties in Abuja continue to invest in private security, CCTV, access control and smart home solutions.</p>
      <h3>Common offerings</h3>
      <ul>
        <li>Armed and unarmed guard services</li>
        <li>CCTV installation and monitoring</li>
        <li>Access control systems</li>
        <li>Smart locks and home security consulting</li>
        <li>Estate security advisory</li>
      </ul>
      <button class="btn btn-primary" onclick="closeModal('serviceModal'); document.getElementById('contact').scrollIntoView({behavior:'smooth'}); document.getElementById('service').value='security';">Request security services</button>
    `
  }
];

// Render service cards
function renderServices(filterText = "", area = "") {
  const grid = document.getElementById("servicesGrid");
  const q = filterText.toLowerCase().trim();
  
  const filtered = services.filter(s => {
    if (!q) return true;
    return (
      s.title.toLowerCase().includes(q) ||
      s.short.toLowerCase().includes(q) ||
      s.id.includes(q)
    );
  });
  
  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--gray-500);">No matching services. Try a different search or <a href="#contact">contact us</a>.</p>`;
    return;
  }
  
  grid.innerHTML = filtered.map(s => `
    <article class="service-card" data-id="${s.id}" onclick="openService('${s.id}')">
      <div class="icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.short}</p>
      <span class="tag ${s.tagClass}">${s.tag}</span>
    </article>
  `).join("");
}

function openService(id) {
  const service = services.find(s => s.id === id);
  if (!service) return;
  document.getElementById("serviceModalContent").innerHTML = service.details;
  openModal("serviceModal");
}

function openModal(id) {
  document.getElementById(id).classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
  document.body.style.overflow = "";
}

// Close modal on backdrop click
document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal(modal.id);
  });
});

// Search
document.getElementById("searchBtn").addEventListener("click", () => {
  const q = document.getElementById("searchInput").value;
  const area = document.getElementById("areaFilter").value;
  renderServices(q, area);
  document.getElementById("services").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("searchInput").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    document.getElementById("searchBtn").click();
  }
});

// Mobile menu
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

// Forms (demo – just show confirmation)
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you! Your request has been received. In a live version this would notify the team via email/WhatsApp and start matching.");
  e.target.reset();
});

document.getElementById("providerForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Listing submitted! In production this would go into a review queue and then appear in the directory.");
  closeModal("providerModal");
  e.target.reset();
});

// Init
renderServices();
