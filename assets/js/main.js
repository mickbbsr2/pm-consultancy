/**
 * PM Industrial & Project Consultants
 * Interactive Hero Tabs, Navigation, FAQ Accordions & WhatsApp Enquiry Handler
 */

const BUSINESS_WHATSAPP = '919437229269';

const SERVICES_DATA = [
  {
    id: 'project-feasibility-dpr',
    num: '01',
    title: 'Project Feasibility & DPR',
    tag: 'Service 01 of 08 · Planning & Viability',
    summary:
      'Bankable Detailed Project Reports (DPR), Techno-Economic Viability (TEV) studies, and market/cost projections prepared for IDCO land allotment, IPICOL clearances, and bank term loans.',
    points: [
      'Complete capital cost, working capital & ROI financial modeling',
      'Aligned with SBI/PSU bank appraisal & MSME subsidy norms',
      'Process flow, machinery sizing & manpower planning'
    ],
    url: 'services/project-feasibility-dpr.html'
  },
  {
    id: 'statutory-approvals-licences',
    num: '02',
    title: 'Statutory Approvals & Licences',
    tag: 'Service 02 of 08 · Regulatory Liaison',
    summary:
      'Single-window coordination for GO-SWIFT, Directorate of Factories & Boilers, Fire NOC, Labour licences, Trade licences, and department clearances across Odisha.',
    points: [
      'GO-SWIFT & IPICOL single-window portal filing & follow-up',
      'Factory plan approval, Factory Licence & Boiler registration',
      'Fire safety NOC, weights & measures, and local municipal clearances'
    ],
    url: 'services/statutory-approvals-licences.html'
  },
  {
    id: 'subsidies-incentives',
    num: '03',
    title: 'Subsidies & Incentives',
    tag: 'Service 03 of 08 · Capital & Interest Relief',
    summary:
      'End-to-end advisory and claim documentation for Odisha Industrial Policy Resolution (IPR), MSME Development Policy, Food Processing incentives, and central PMEGP/CLCSS schemes.',
    points: [
      'Eligibility assessment across State IPR & Central MSME schemes',
      'Capital investment subsidy, interest subvention & SGST reimbursement',
      'Stamp duty exemption, power tariff incentives & claim tracking'
    ],
    url: 'services/subsidies-incentives.html'
  },
  {
    id: 'environmental-compliance',
    num: '04',
    title: 'Environmental Compliance',
    tag: 'Service 04 of 08 · OSPCB & Green Clearances',
    summary:
      'Timely Consent to Establish (CTE), Consent to Operate (CTO), renewals, and hazardous/plastic waste authorizations with the Odisha State Pollution Control Board (OSPCB).',
    points: [
      'Red, Orange & Green category assessment and OSPCB portal filing',
      'ETP/STP adequacy reporting and air/water compliance documentation',
      'Periodic consent renewals and annual environmental statements'
    ],
    url: 'services/environmental-compliance.html'
  },
  {
    id: 'plant-layout-planning',
    num: '05',
    title: 'Plant Layout & Planning',
    tag: 'Service 05 of 08 · Industrial Engineering',
    summary:
      'Practical factory layout, machinery line placement, material handling flow, and utility zoning designed to satisfy Factory Inspector norms and maximize floor efficiency.',
    points: [
      'Code-compliant building & machinery layout drawings for approvals',
      'Raw material, WIP, finished goods & forklift movement optimization',
      'Electrical load, DG, compressor & utility room sizing'
    ],
    url: 'services/plant-layout-planning.html'
  },
  {
    id: 'quality-iso-certification',
    num: '06',
    title: 'Quality & ISO Certification',
    tag: 'Service 06 of 08 · Standards & Audits',
    summary:
      'Gap analysis, SOP documentation, internal audits, and certification readiness for ISO 9001, ISO 14001, ISO 45001, FSSAI, and Udyam/ZED quality frameworks.',
    points: [
      'ISO 9001 (QMS), ISO 14001 (EMS) & ISO 45001 (OHSMS) readiness',
      'FSSAI state/central licensing and GMP/HACCP documentation',
      'MSME ZED certification support for tender & OEM eligibility'
    ],
    url: 'services/quality-iso-certification.html'
  },
  {
    id: 'project-finance-bank-loans',
    num: '07',
    title: 'Project Finance & Bank Loans',
    tag: 'Service 07 of 08 · Debt & Working Capital',
    summary:
      'Structured CMA data, term loan proposals, CC/working capital appraisal packs, and CGTMSE collateral-free financing support tailored for manufacturing and service enterprises.',
    points: [
      'CMA data, DSCR, IRR & sensitivity analysis for credit committees',
      'New unit term loans, expansion funding & machinery finance',
      'Coordination through appraisal queries up to sanction & disbursement'
    ],
    url: 'services/project-finance-bank-loans.html'
  },
  {
    id: 'industrial-land-allotment',
    num: '08',
    title: 'Industrial Land & Allotment',
    tag: 'Service 08 of 08 · Land & Site Readiness',
    summary:
      'Guidance for IDCO industrial estate land applications, land-use conversion, site due diligence, lease documentation, and boundary/utility coordination in Odisha.',
    points: [
      'IDCO industrial estate plot application & DPR alignment',
      'Private industrial land conversion & statutory due diligence',
      'Possession, lease execution & water/power connection coordination'
    ],
    url: 'services/industrial-land-allotment.html'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initHeroServiceTabs();
  initFaqAccordions();
  initEnquiryForm();
});

function initMobileNav() {
  const toggleBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

function initHeroServiceTabs() {
  const tabButtons = document.querySelectorAll('[data-service-tab]');
  if (!tabButtons.length) return;

  const badgeEl = document.getElementById('spotlightBadge');
  const titleEl = document.getElementById('spotlightTitle');
  const descEl = document.getElementById('spotlightDesc');
  const pointsEl = document.getElementById('spotlightPoints');
  const detailLinkEl = document.getElementById('spotlightDetailLink');
  const enquireLinkEl = document.getElementById('spotlightEnquireLink');

  function activateService(serviceId) {
    const service = SERVICES_DATA.find((s) => s.id === serviceId) || SERVICES_DATA[0];

    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.serviceTab === service.id;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    if (badgeEl) badgeEl.textContent = service.tag;
    if (titleEl) titleEl.textContent = service.title;
    if (descEl) descEl.textContent = service.summary;

    if (pointsEl) {
      pointsEl.innerHTML = service.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('');
    }

    if (detailLinkEl) detailLinkEl.setAttribute('href', service.url);
    if (enquireLinkEl) {
      enquireLinkEl.setAttribute('href', `enquiry.html?service=${encodeURIComponent(service.title)}`);
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => activateService(btn.dataset.serviceTab));
  });

  activateService(SERVICES_DATA[0].id);
}

function initFaqAccordions() {
  const faqQuestions = document.querySelectorAll('.faq-q');
  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      const icon = btn.querySelector('.faq-toggle-icon');
      if (icon) icon.textContent = isOpen ? '−' : '+';
    });
  });
}

function initEnquiryForm() {
  const form = document.getElementById('enquiryForm');
  if (!form) return;

  const serviceSelect = document.getElementById('serviceRequired');
  const alertBox = document.getElementById('enquiryAlert');

  // Pre-fill service dropdown if ?service= query param is present
  const params = new URLSearchParams(window.location.search);
  const preselected = params.get('service');
  if (preselected && serviceSelect) {
    for (const option of serviceSelect.options) {
      if (
        option.value.toLowerCase() === preselected.toLowerCase() ||
        option.text.toLowerCase().includes(preselected.toLowerCase())
      ) {
        serviceSelect.value = option.value;
        break;
      }
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Honeypot spam protection
    const honeypot = form.querySelector('input[name="company_website"]');
    if (honeypot && honeypot.value.trim() !== '') {
      return;
    }

    const fullName = form.fullName.value.trim();
    const companyName = form.companyName.value.trim();
    const phone = form.phone.value.trim();
    const service = form.serviceRequired.value.trim();
    const location = form.projectLocation.value.trim();
    const stage = form.projectStage ? form.projectStage.value.trim() : '';
    const requirement = form.requirement.value.trim();
    const consent = form.consent.checked;

    if (!fullName || !phone || !service || !requirement || !consent) {
      showAlert(
        alertBox,
        true,
        'Please complete all required fields (*) and confirm your consent before sending.'
      );
      return;
    }

    const messageLines = [
      '*New Project Enquiry — PM Industrial & Project Consultants*',
      '',
      `*Name:* ${fullName}`,
      `*Phone:* ${phone}`,
      companyName ? `*Company / Unit:* ${companyName}` : null,
      `*Service Required:* ${service}`,
      location ? `*Project Location:* ${location}` : null,
      stage ? `*Project Stage:* ${stage}` : null,
      '',
      `*Requirement Details:*`,
      requirement
    ].filter(Boolean);

    const formattedText = messageLines.join('\n');
    const waUrl = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(formattedText)}`;

    // Open WhatsApp in new tab
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    showAlert(
      alertBox,
      false,
      `<strong>WhatsApp Enquiry Ready!</strong> We opened WhatsApp with your pre-filled enquiry details.<br><br>
       <a class="btn btn-gold btn-sm" href="${waUrl}" target="_blank" rel="noopener noreferrer">Open WhatsApp Again</a>
       <button type="button" id="copyEnquiryBtn" class="btn btn-outline-navy btn-sm" style="margin-left:8px;">Copy Enquiry Text</button>`
    );

    const copyBtn = document.getElementById('copyEnquiryBtn');
    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(formattedText).then(() => {
          copyBtn.textContent = 'Copied!';
        });
      });
    }
  });
}

function showAlert(box, isError, html) {
  if (!box) return;
  box.className = `form-alert show${isError ? ' error' : ''}`;
  box.innerHTML = html;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
