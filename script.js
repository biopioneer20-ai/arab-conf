/* ==========================================================================
   المؤتمر السابع للطفل العربي المميز - Interactive Scripts
   ========================================================================== */

document.documentElement.classList.add('js-ready');

const FORM_ENDPOINT_URL = 'https://script.google.com/macros/s/AKfycbyoyWfyy1XGb_IPNq6bnx1VhC-JDGW73OB4BuI_XVB89StoUQ0sEkaIvwBmbVgtaEdWVw/exec';
const CONFERENCE_EMAIL = 'arab7thchildconf@gmail.com';
const WHATSAPP_NUMBER = '966500205702';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Navbar, Scroll Progress & Back-to-Top
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  function handleScroll() {
    const scrollY = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', scrollY > 20);
    if (backToTopBtn) backToTopBtn.classList.toggle('visible', scrollY > 450);

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Scroll-Reveal Observer & Animated Stats Counter
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  const statNums = document.querySelectorAll('.stat-num[data-count]');
  if ('IntersectionObserver' in window && statNums.length) {
    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10) || 0;
          let current = 0;
          const stepTime = Math.max(40, Math.floor(900 / Math.max(target, 1)));
          const timer = setInterval(() => {
            current += 1;
            el.textContent = String(current);
            if (current >= target) clearInterval(timer);
          }, stepTime);
          countObs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    statNums.forEach((el) => countObs.observe(el));
  }

  // 3. Live Countdown Timer to March 27, 2027 09:00 (Cairo UTC+2)
  const targetDate = new Date('2027-03-27T09:00:00+02:00').getTime();
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');

  function updateCountdown() {
    const diff = targetDate - Date.now();
    if (diff <= 0) {
      if (cdDays) cdDays.textContent = '0';
      if (cdHours) cdHours.textContent = '00';
      if (cdMins) cdMins.textContent = '00';
      if (cdSecs) cdSecs.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (cdDays) cdDays.textContent = String(days);
    if (cdHours) cdHours.textContent = String(hours).padStart(2, '0');
    if (cdMins) cdMins.textContent = String(mins).padStart(2, '0');
    if (cdSecs) cdSecs.textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 4. Tabs for Research Papers / Projects / Publishing / Benefits
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  // 5. Sponsorship Comparison Table Toggle
  const toggleTableBtn = document.getElementById('toggleTableBtn');
  const comparisonTable = document.getElementById('comparisonTable');

  if (toggleTableBtn && comparisonTable) {
    toggleTableBtn.addEventListener('click', () => {
      const isHidden = comparisonTable.hasAttribute('hidden');
      if (isHidden) {
        comparisonTable.removeAttribute('hidden');
        toggleTableBtn.textContent = 'إخفاء جدول المقارنة التفصيلي ▲';
        toggleTableBtn.setAttribute('aria-expanded', 'true');
      } else {
        comparisonTable.setAttribute('hidden', '');
        toggleTableBtn.textContent = 'عرض جدول المقارنة التفصيلي لجميع مزايا الرعاية ▼';
        toggleTableBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 6. Toast Helper & Copy Bank Details
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3000);
  }

  document.querySelectorAll('.btn-copy').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast('تم نسخ الرقم بنجاح ✓');
      } catch {
        const temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast('تم نسخ الرقم بنجاح ✓');
      }
    });
  });

  // 7. Registration / Sponsorship Form Switcher
  const switchBtns = document.querySelectorAll('.switch-btn');
  const participantForm = document.getElementById('participantForm');
  const sponsorForm = document.getElementById('sponsorForm');
  const sTierSelect = document.getElementById('sTier');
  const formFeedback = document.getElementById('formFeedback');

  function activateForm(type) {
    switchBtns.forEach((b) => b.classList.toggle('active', b.dataset.form === type));
    if (participantForm) participantForm.classList.toggle('active', type === 'participant');
    if (sponsorForm) sponsorForm.classList.toggle('active', type === 'sponsor');
    if (formFeedback) formFeedback.setAttribute('hidden', '');
  }

  switchBtns.forEach((btn) => {
    btn.addEventListener('click', () => activateForm(btn.dataset.form));
  });

  document.querySelectorAll('.select-sponsor').forEach((link) => {
    link.addEventListener('click', () => {
      const tier = link.dataset.tier;
      activateForm('sponsor');
      if (sTierSelect && tier) sTierSelect.value = tier;
      showToast(`تم اختيار باقة: ${tier}`);
    });
  });

  // 8. Form Submission Logic
  function getParticipantPayload() {
    return {
      formType: 'participant',
      name: document.getElementById('pName').value.trim(),
      country: document.getElementById('pCountry').value.trim(),
      org: document.getElementById('pOrg').value.trim() || 'غير محدد',
      participationType: document.getElementById('pType').value,
      axis: document.getElementById('pAxis').value,
      phone: document.getElementById('pPhone').value.trim(),
      email: document.getElementById('pEmail').value.trim(),
      notes: document.getElementById('pNotes').value.trim() || 'لا توجد'
    };
  }

  function getSponsorPayload() {
    return {
      formType: 'sponsor',
      company: document.getElementById('sCompany').value.trim(),
      tier: document.getElementById('sTier').value,
      contact: document.getElementById('sContact').value.trim(),
      phone: document.getElementById('sPhone').value.trim(),
      email: document.getElementById('sEmail').value.trim(),
      address: document.getElementById('sAddress').value.trim() || 'غير محدد',
      notes: document.getElementById('sNotes').value.trim() || 'لا توجد'
    };
  }

  function formatWhatsappText(payload) {
    if (payload.formType === 'sponsor') {
      return [
        'استمارة طلب رعاية - المؤتمر السابع للطفل العربي المميز',
        `الشركة/المؤسسة: ${payload.company}`,
        `فئة الرعاية: ${payload.tier}`,
        `مسؤول التواصل: ${payload.contact}`,
        `رقم الموبايل: ${payload.phone}`,
        `البريد الإلكتروني: ${payload.email}`,
        `العنوان: ${payload.address}`,
        `ملاحظات: ${payload.notes}`
      ].join('\n');
    }
    return [
      'طلب تسجيل - المؤتمر السابع للطفل العربي المميز',
      `الاسم: ${payload.name}`,
      `الدولة: ${payload.country}`,
      `الجهة/المؤسسة: ${payload.org}`,
      `فئة المشاركة: ${payload.participationType}`,
      `المحور العلمي: ${payload.axis}`,
      `رقم الجوال: ${payload.phone}`,
      `البريد الإلكتروني: ${payload.email}`,
      `ملاحظات/عنوان الورقة: ${payload.notes}`
    ].join('\n');
  }

  function setButtonLoading(btn, isLoading) {
    if (!btn) return;
    btn.disabled = isLoading;
    const spinner = btn.querySelector('.btn-spinner');
    if (spinner) spinner.hidden = !isLoading;
  }

  function renderFeedback({ isWarning = false, title, message, whatsappText, mailtoHref }) {
    if (!formFeedback) return;
    formFeedback.classList.toggle('is-warning', isWarning);
    document.getElementById('feedbackIcon').textContent = isWarning ? '!' : '✓';
    document.getElementById('feedbackTitle').textContent = title;
    document.getElementById('feedbackMessage').textContent = message;

    const actionsEl = document.getElementById('feedbackActions');
    actionsEl.innerHTML = '';

    if (whatsappText) {
      const waLink = document.createElement('a');
      waLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;
      waLink.target = '_blank';
      waLink.rel = 'noopener';
      waLink.className = 'btn btn-primary btn-sm';
      waLink.textContent = 'تأكيد إضافي عبر واتساب';
      actionsEl.appendChild(waLink);
    }

    if (mailtoHref) {
      const mailLink = document.createElement('a');
      mailLink.href = mailtoHref;
      mailLink.className = 'btn btn-outline-dark btn-sm';
      mailLink.textContent = 'إرسال عبر البريد الإلكتروني';
      actionsEl.appendChild(mailLink);
    }

    formFeedback.removeAttribute('hidden');
    formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  async function submitFormPayload(payload) {
    try {
      const res = await fetch(FORM_ENDPOINT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const json = await res.json().catch(() => null);
        if (!json || json.status === 'success') {
          return { ok: true };
        }
        return { ok: false, error: json.message || 'خطأ غير متوقع' };
      }
    } catch (_) {
      try {
        await fetch(FORM_ENDPOINT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });
        return { ok: true };
      } catch (__) {}
    }

    return { ok: false };
  }

  async function handleFormSubmission(formEl, submitBtn, payload) {
    setButtonLoading(submitBtn, true);
    const waText = formatWhatsappText(payload);
    const mailSubject =
      payload.formType === 'sponsor'
        ? `استمارة طلب رعاية - ${payload.company}`
        : `طلب تسجيل في المؤتمر السابع - ${payload.name}`;
    const mailtoHref = `mailto:${CONFERENCE_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(waText)}`;

    const result = await submitFormPayload(payload);
    setButtonLoading(submitBtn, false);

    if (result.ok) {
      formEl.reset();
      showToast('تم استلام طلبك بنجاح ✓');
      renderFeedback({
        title: 'تم استلام طلبك بنجاح!',
        message: 'شكراً لتسجيلك في المؤتمر السابع للطفل العربي المميز. تم إرسال بياناتك إلى اللجنة المنظمة وسنتواصل معك قريباً.',
        whatsappText: waText
      });
    } else {
      renderFeedback({
        isWarning: true,
        title: 'تعذر الإرسال التلقائي حالياً',
        message: 'يرجى إتمام إرسال بياناتك الجاهزة بضغطة واحدة عبر واتساب أو البريد الإلكتروني أدناه:',
        whatsappText: waText,
        mailtoHref
      });
    }
  }

  if (participantForm) {
    participantForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFormSubmission(participantForm, document.getElementById('pSubmitBtn'), getParticipantPayload());
    });
  }

  if (sponsorForm) {
    sponsorForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFormSubmission(sponsorForm, document.getElementById('sSubmitBtn'), getSponsorPayload());
    });
  }

  const pWhatsappBtn = document.getElementById('pWhatsappBtn');
  if (pWhatsappBtn && participantForm) {
    pWhatsappBtn.addEventListener('click', () => {
      if (!participantForm.reportValidity()) return;
      const msg = encodeURIComponent(formatWhatsappText(getParticipantPayload()));
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener');
    });
  }

  const sWhatsappBtn = document.getElementById('sWhatsappBtn');
  if (sWhatsappBtn && sponsorForm) {
    sWhatsappBtn.addEventListener('click', () => {
      if (!sponsorForm.reportValidity()) return;
      const msg = encodeURIComponent(formatWhatsappText(getSponsorPayload()));
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener');
    });
  }
});
