import React from 'react'

import Script from 'dangerous-html/react'

import './navigation.css'

const Navigation = (props) => {
  return (
    <div className="navigation-container1">
      <nav className="navigation-wrapper">
        <div className="navigation-container">
          <a href="/">
            <div aria-label="Pathwise Home" className="navigation-brand">
              <div className="navigation-logo-icon">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m16.24 7.76l-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"></path>
                    <circle r="10" cx="12" cy="12"></circle>
                  </g>
                </svg>
              </div>
              <span className="section-title">Pathwise</span>
            </div>
          </a>
          <div className="navigation-desktop-menu">
            <div className="navigation-links">
              <a href="/explore">
                <div className="navigation-link">
                  <span>Explore Paths</span>
                </div>
              </a>
              <a href="/guides">
                <div className="navigation-link">
                  <span>Visual Guides</span>
                </div>
              </a>
              <a href="/pricing">
                <div className="navigation-link">
                  <span>Pricing</span>
                </div>
              </a>
              <a href="/about">
                <div className="navigation-link">
                  <span>Our Mission</span>
                </div>
              </a>
            </div>
            <div className="navigation-actions">
              <a href="/login">
                <div className="btn-outline btn-sm btn">
                  <span>Sign In</span>
                </div>
              </a>
              <a href="/get-started">
                <div className="btn-sm btn-primary btn">
                  <span>Get Started</span>
                </div>
              </a>
            </div>
          </div>
          <button
            id="mobile-menu-toggle"
            aria-label="Open Menu"
            aria-expanded="false"
            className="navigation-mobile-toggle"
          >
            <svg
              width="24"
              xmlns="http://www.w3.org/2000/svg"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 6h16M4 12h16M4 18h16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </button>
        </div>
      </nav>
      <div id="mobile-menu-overlay" className="navigation-mobile-overlay">
        <div className="navigation-mobile-header">
          <a href="/">
            <div aria-label="Pathwise Home" className="navigation-brand">
              <div className="navigation-logo-icon">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m16.24 7.76l-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"></path>
                    <circle r="10" cx="12" cy="12"></circle>
                  </g>
                </svg>
              </div>
              <span className="section-title">Pathwise</span>
            </div>
          </a>
          <button
            id="mobile-menu-close"
            aria-label="Close Menu"
            className="navigation-mobile-toggle"
          >
            <svg
              width="24"
              xmlns="http://www.w3.org/2000/svg"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zm-5.5-3.5l-5 5m0-5l5 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </button>
        </div>
        <div className="navigation-mobile-content">
          <div className="navigation-mobile-links">
            <a href="/explore">
              <div className="navigation-mobile-link">
                <span>Explore Paths</span>
              </div>
            </a>
            <a href="/guides">
              <div className="navigation-mobile-link">
                <span>Visual Guides</span>
              </div>
            </a>
            <a href="/pricing">
              <div className="navigation-mobile-link">
                <span>Pricing</span>
              </div>
            </a>
            <a href="/about">
              <div className="navigation-mobile-link">
                <span>Our Mission</span>
              </div>
            </a>
          </div>
          <div className="navigation-mobile-footer">
            <a href="/get-started">
              <div className="btn-primary btn btn-lg">
                <span>Get Started</span>
              </div>
            </a>
            <a href="/login">
              <div className="btn-outline btn btn-lg">
                <span>Sign In</span>
              </div>
            </a>
          </div>
        </div>
      </div>
      <div className="navigation-container2">
        <div className="navigation-container3">
          <Script
            html={`<style>
        @keyframes slideIn {from {transform: translateY(-10px);
opacity: 0;}
to {transform: translateY(0);
opacity: 1;}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="navigation-container4">
        <div className="navigation-container5">
          <Script
            html={`<script defer data-name="navigation-logic">
(function(){
  const toggleOpen = document.getElementById("mobile-menu-toggle")
  const toggleClose = document.getElementById("mobile-menu-close")
  const mobileMenu = document.getElementById("mobile-menu-overlay")

  const openMenu = () => {
    mobileMenu.classList.add("is-active")
    document.body.style.overflow = "hidden"
    toggleOpen.setAttribute("aria-expanded", "true")
  }

  const closeMenu = () => {
    mobileMenu.classList.remove("is-active")
    document.body.style.overflow = ""
    toggleOpen.setAttribute("aria-expanded", "false")
  }

  toggleOpen.addEventListener("click", openMenu)
  toggleClose.addEventListener("click", closeMenu)

  const mobileLinks = document.querySelectorAll(".navigation-mobile-link")
  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMenu)
  })

  window.addEventListener("scroll", () => {
    const navContainer = document.querySelector(".navigation-container")
    if (window.scrollY > 50) {
      navContainer.style.transform = "scale(0.98)"
      navContainer.style.boxShadow = "0 12px 40px color-mix(in oklab, var(--color-neutral) 25%, transparent)"
    } else {
      navContainer.style.transform = "scale(1)"
      navContainer.style.boxShadow = "0 8px 32px color-mix(in oklab, var(--color-neutral) 15%, transparent)"
    }
  })
})()
</script>`}
          ></Script>
        </div>
      </div>
    </div>
  )
}

export default Navigation
