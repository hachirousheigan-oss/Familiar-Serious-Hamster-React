import React from 'react'

import Script from 'dangerous-html/react'

import './footer.css'

const Footer = (props) => {
  return (
    <div className="footer-container1">
      <footer className="footer-wrapper">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-column footer-brand">
              <div className="footer-logo-group">
                <svg
                  width="32"
                  xmlns="http://www.w3.org/2000/svg"
                  height="32"
                  viewBox="0 0 24 24"
                  className="footer-logo-icon"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22 10v6"></path>
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>
                  </g>
                </svg>
                <span className="footer-logo-text">Pathwise</span>
              </div>
              <p className="footer-description section-content">
                Visualizing the path to business clarity. We help founders and
                freelancers navigate structures, money, and legal decisions
                without the overwhelm.
              </p>
              <div className="footer-social-links">
                <a href="#">
                  <div aria-label="Twitter" className="footer-social-icon">
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6c2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4c-.9-4.2 4-6.6 7-3.8c1.1 0 3-1.2 3-1.2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </div>
                </a>
                <a href="#">
                  <div aria-label="LinkedIn" className="footer-social-icon">
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2a2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6M2 9h4v12H2z"></path>
                        <circle r="2" cx="4" cy="4"></circle>
                      </g>
                    </svg>
                  </div>
                </a>
                <a href="#">
                  <div aria-label="Instagram" className="footer-social-icon">
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect
                          x="2"
                          y="2"
                          rx="5"
                          ry="5"
                          width="20"
                          height="20"
                        ></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01"></path>
                      </g>
                    </svg>
                  </div>
                </a>
              </div>
            </div>
            <div className="footer-column">
              <h2 className="section-subtitle footer-heading">Explore Paths</h2>
              <ul className="footer-links-list">
                <li>
                  <a href="#">
                    <div className="footer-link">
                      <span>Solo Freelancing</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <div className="footer-link">
                      <span>Startup Structures</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <div className="footer-link">
                      <span>Tax Foundations</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <div className="footer-link">
                      <span>Legal Basics</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <div className="footer-link">
                      <span>Resource Hub</span>
                    </div>
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h2 className="section-subtitle footer-heading">Platform</h2>
              <ul className="footer-links-list">
                <li>
                  <a href="#">
                    <div className="footer-link">
                      <span>About Pathwise</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <div className="footer-link">
                      <span>How it Works</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <div className="footer-link">
                      <span>Success Stories</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <div className="footer-link">
                      <span>Contact Support</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <div className="footer-link">
                      <span>Newsletter</span>
                    </div>
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-column footer-newsletter">
              <h2 className="section-subtitle footer-heading">Stay Informed</h2>
              <p className="footer-newsletter-text section-content">
                Get weekly insights on business structures and money decisions.
              </p>
              <form
                action="/subscribe"
                method="POST"
                data-form-id="ad375585-6e8b-481b-b704-a82f5e731ffa"
                className="footer-form"
              >
                <div className="footer-input-group">
                  <input
                    type="email"
                    id="thq_textinput_tbWt"
                    name="textinput"
                    required="true"
                    aria-label="Email address"
                    placeholder="Enter your email"
                    data-form-field-id="thq_textinput_tbWt"
                    className="footer-input"
                  />
                  <button
                    id="thq_button_dby8"
                    name="button"
                    type="submit"
                    data-form-field-id="thq_button_dby8"
                    className="footer-submit-btn btn-sm btn-primary btn"
                  >
                    <svg
                      width="18"
                      xmlns="http://www.w3.org/2000/svg"
                      height="18"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M5 12h14m-7-7l7 7l-7 7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-disclaimer">
              <p className="footer-disclaimer-text">
                Disclaimer: Pathwise is an educational platform and does not
                provide legal, tax, or financial advice. All information is for
                general educational purposes only.
              </p>
            </div>
            <div className="footer-legal">
              <p className="footer-copyright">
                &amp;copy; 2026 Pathwise Educational Platform. Built for the
                next generation of founders.
              </p>
              <div className="footer-legal-links">
                <a href="#">
                  <div className="footer-legal-link">
                    <span>Privacy Policy</span>
                  </div>
                </a>
                <a href="#">
                  <div className="footer-legal-link">
                    <span>Terms of Service</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <div className="footer-container2">
        <div className="footer-container3">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
.footer-social-icon, .footer-link, .footer-social-icon:hover {
  transform: none !important;
  transition: none !important;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="footer-container4">
        <div className="footer-container5">
          <Script
            html={`<script defer data-name="footer-logic">
(function(){
  const footerForm = document.querySelector(".footer-form")
  const footerInput = document.querySelector(".footer-input")

  if (footerForm) {
    footerForm.addEventListener("submit", (e) => {
      // Native validation handles the check, this is for UX feedback
      if (footerInput.checkValidity()) {
        const btn = footerForm.querySelector(".footer-submit-btn")
        const originalContent = btn.innerHTML

        // Visual feedback for submission
        btn.style.backgroundColor = "var(--color-secondary)"
        btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'

        // Reset after 3 seconds (simulating success state)
        setTimeout(() => {
          btn.style.backgroundColor = ""
          btn.innerHTML = originalContent
          footerForm.reset()
        }, 3000)
      }
    })
  }

  // Interaction enhancement: Subtle stagger animation for social icons on viewport entry
  const observerOptions = {
    threshold: 0.1,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const icons = entry.target.querySelectorAll(".footer-social-icon")
        icons.forEach((icon, index) => {
          icon.style.opacity = "0"
          icon.style.transform = "translateY(10px)"
          icon.style.transition = \`all 0.5s ease \${index * 0.1}s\`

          requestAnimationFrame(() => {
            icon.style.opacity = "1"
            icon.style.transform = "translateY(0)"
          })
        })
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  const socialContainer = document.querySelector(".footer-social-links")
  if (socialContainer) {
    observer.observe(socialContainer)
  }
})()
</script>`}
          ></Script>
        </div>
      </div>
    </div>
  )
}

export default Footer
