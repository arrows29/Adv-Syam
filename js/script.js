document.addEventListener("DOMContentLoaded", () => {
  // Show the entry disclaimer until the visitor agrees in this browser session.
  const agreementKey = "syamAdvocateDisclaimerAgreed";
  if (sessionStorage.getItem(agreementKey) !== "yes") {
    const gate = document.createElement("section");
    gate.className = "disclaimer-gate";
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-modal", "true");
    gate.setAttribute("aria-labelledby", "entry-disclaimer-title");
    gate.innerHTML = `
      <div class="disclaimer-panel">
        <div class="disclaimer-emblem" aria-hidden="true">§</div>
        <p class="disclaimer-kicker">ADVOCATE SYAM S NAIR · THIRUVANANTHAPURAM</p>
        <h2 id="entry-disclaimer-title">Disclaimer</h2>
        <div class="disclaimer-copy">
          <p>The rules of the Bar Council of India prohibit advocates from advertising or soliciting work through communication in the public domain. This website is published solely for informational purposes and is not intended to advertise legal services or solicit clients.</p>
          <p>The information on this website is provided only to help visitors understand the professional profile and areas of legal practice of Advocate Syam S Nair. It should not be understood as legal advice, nor does it create an advocate–client relationship.</p>
          <p>No responsibility is accepted for any decision taken by a reader solely on the basis of information available on this website. Visitors should obtain advice appropriate to their own circumstances before acting on any legal matter.</p>
          <p>By selecting <strong>AGREE</strong>, you acknowledge that you have read and understood this disclaimer, and that your visit is for information and understanding only, not for advertising or solicitation.</p>
        </div>
        <p class="disclaimer-feedback" aria-live="polite"></p>
        <div class="disclaimer-actions">
          <button class="disclaimer-agree" type="button">Agree</button>
          <button class="disclaimer-disagree" type="button">Disagree</button>
        </div>
        <p class="disclaimer-footnote">Please read this notice before entering the website.</p>
      </div>`;
    document.body.appendChild(gate);
    document.body.classList.add("disclaimer-locked");
    const agree = gate.querySelector(".disclaimer-agree");
    const disagree = gate.querySelector(".disclaimer-disagree");
    const feedback = gate.querySelector(".disclaimer-feedback");
    agree.focus();
    agree.addEventListener("click", () => {
      sessionStorage.setItem(agreementKey, "yes");
      gate.classList.add("is-closing");
      document.body.classList.remove("disclaimer-locked");
      window.setTimeout(() => gate.remove(), 220);
    });
    disagree.addEventListener("click", () => {
      feedback.textContent = "You have chosen not to agree. Website content will remain unavailable. You may close this tab or select Agree if you wish to continue.";
      agree.focus();
    });
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
});