/**
 * PM Industrial Consultancy
 * Interactive Hero Tabs, Navigation, FAQ Accordions & WhatsApp Enquiry Handler
 */

const BUSINESS_WHATSAPP = '919437229269';

const SERVICES_DATA = [
  {
    id: 'entrepreneur-consultancy',
    num: '01',
    title: 'Free Consultancy for Entrepreneurs',
    tag: 'Service 01 of 07 · Entrepreneur Support',
    summary:
      'Initial consultancy for upcoming entrepreneurs exploring a new business or MSME project.',
    points: [
      'Discuss your business idea and project requirements',
      'Understand relevant registrations and documentation',
      'Review next steps for project reports, land and incentives'
    ],
    url: 'services/entrepreneur-consultancy.html'
  },
  {
    id: 'ein-udyam-registration',
    num: '02',
    title: 'EIN & Udyam Registration',
    tag: 'Service 02 of 07 · Business Registration',
    summary:
      'Registration assistance for EIN and Udyam, as listed among the consultancy services.',
    points: [
      'Guidance on registration requirements and application details',
      'Help organize business and promoter information',
      'Support with submission and follow-up documentation'
    ],
    url: 'services/ein-udyam-registration.html'
  },
  {
    id: 'project-feasibility-dpr',
    num: '03',
    title: 'Bankable Project Reports (DPR)',
    tag: 'Service 03 of 07 · Project Reports',
    summary:
      'Preparation of bankable Detailed Project Reports to support project planning and finance applications.',
    points: [
      'Project profile, proposed activity and investment details',
      'Project cost and financial projections',
      'Report documentation for bank and project applications'
    ],
    url: 'services/project-feasibility-dpr.html'
  },
  {
    id: 'industrial-land-allotment',
    num: '04',
    title: 'GO-SWIFT & IDCO Land Application',
    tag: 'Service 04 of 07 · Industrial Land',
    summary:
      'Assistance with GO-SWIFT applications for allotment of IDCO industrial land.',
    points: [
      'Prepare project information for the application',
      'Organize supporting documents for IDCO land allotment',
      'Application assistance through the GO-SWIFT portal'
    ],
    url: 'services/industrial-land-allotment.html'
  },
  {
    id: 'subsidies-incentives',
    num: '05',
    title: 'MSME Incentives & Subsidies',
    tag: 'Service 05 of 07 · MSME Support',
    summary:
      'Preparation assistance for MSME incentive proposals and applicable types of subsidy.',
    points: [
      'Discuss the proposed project and potential incentive routes',
      'Organize investment and supporting documents',
      'Prepare documentation for applicable subsidy proposals'
    ],
    url: 'services/subsidies-incentives.html'
  },
  {
    id: 'production-certificate',
    num: '06',
    title: 'Production Certificate Assistance',
    tag: 'Service 06 of 07 · Production Certificate',
    summary:
      'Assistance with production certificate applications and related project documentation.',
    points: [
      'Review the certificate requirement for your unit',
      'Organize relevant project and production information',
      'Prepare and submit supporting application documents'
    ],
    url: 'services/production-certificate.html'
  },
  {
    id: 'pmegp-assistance',
    num: '07',
    title: 'PMEGP Application Assistance',
    tag: 'Service 07 of 07 · PMEGP',
    summary:
      'Assistance with PMEGP project applications and the supporting project documentation.',
    points: [
      'Discuss the proposed enterprise and project requirements',
      'Prepare supporting project details and documentation',
      'Application assistance for the PMEGP process'
    ],
    url: 'services/pmegp-assistance.html'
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
      '*New Project Enquiry — PM Industrial Consultancy*',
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
