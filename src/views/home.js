import React from 'react'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './home.css'

const Home = (props) => {
  return (
    <div className="home-container1">
      <Helmet>
        <title>Familiar Serious Hamster</title>
        <meta property="og:title" content="Familiar Serious Hamster" />
        <link
          rel="canonical"
          href="https://familiar-serious-hamster-z7ayh0.teleporthq.app/"
        />
      </Helmet>
      <Navigation></Navigation>
      <section className="hero-section">
        <div className="hero-media-container">
          <img
            alt="Student exploring business pathways"
            src="https://images.pexels.com/photos/8085266/pexels-photo-8085266.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
            className="hero-bg-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content-wrapper">
          <div className="hero-text-block">
            <h1 className="home-hero-title hero-title">
              Demystify Your Business Journey
            </h1>
            <p className="hero-subtitle home-hero-subtitle">
              Clear, visual pathways for students and first-time founders to
              understand business models, legal structures, and money decisions
              without the overwhelm.
            </p>
            <div className="hero-actions">
              <a href="#pathways">
                <div className="home-btn btn-primary btn btn-lg">
                  <span>Explore Pathways</span>
                </div>
              </a>
              <a href="#side-hustle">
                <div className="btn-outline home-btn btn btn-lg">
                  <span>Start a Side Hustle</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="pathways-section">
        <div className="pathways-container">
          <div className="pathways-header">
            <h2 className="section-title">Choose Your Starting Point</h2>
            <p className="section-content">
              Click a journey to see the visual roadmap tailored to your current
              stage.
            </p>
          </div>
          <div className="pathways-grid">
            <div className="pathway-card">
              <div className="pathway-icon-box">
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewbox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zm.894.211v15M9 3.236v15"></path>
                </svg>
              </div>
              <h3 className="section-subtitle">Student → Side Hustle</h3>
              <p className="section-content">
                Learn how to monetize your skills while studying with minimal
                risk.
              </p>
            </div>
            <div className="pathway-card">
              <div className="pathway-icon-box">
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewbox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 12h.01M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2m14 7a18.15 18.15 0 0 1-20 0"></path>
                  <rect x="2" y="6" rx="2" width="20" height="14"></rect>
                </svg>
              </div>
              <h3 className="section-subtitle">Freelancer → Sole Prop</h3>
              <p className="section-content">
                Transition from gig work to a formal business structure
                smoothly.
              </p>
            </div>
            <div className="pathway-card">
              <div className="pathway-icon-box">
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewbox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m8 9l5 5v7H8v-4m0 4H3v-7l5-5m1 1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17h-8m0-14v.01M17 7v.01M17 11v.01M17 15v.01"></path>
                </svg>
              </div>
              <h3 className="section-subtitle">Founder → LLC/Corp</h3>
              <p className="section-content">
                Protect your assets and prepare for growth with the right
                entity.
              </p>
            </div>
            <div className="pathway-card">
              <div className="pathway-icon-box">
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewbox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle r="10" cx="12" cy="12"></circle>
                  <circle r="1" cx="12" cy="12"></circle>
                </svg>
              </div>
              <h3 className="section-subtitle">Creator → Brand</h3>
              <p className="section-content">
                Turn your audience into a sustainable and structured business.
              </p>
            </div>
            <div className="pathway-card">
              <div className="pathway-icon-box">
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewbox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9.5 3h5A1.5 1.5 0 0 1 16 4.5A3.5 3.5 0 0 1 12.5 8h-1A3.5 3.5 0 0 1 8 4.5A1.5 1.5 0 0 1 9.5 3"></path>
                  <path d="M4 17v-1a8 8 0 1 1 16 0v1a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4"></path>
                </svg>
              </div>
              <h3 className="section-subtitle">Side Project → Full Time</h3>
              <p className="section-content">
                Understand the financial triggers for making the big jump.
              </p>
            </div>
            <div className="pathway-card">
              <div className="pathway-icon-box">
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewbox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4zM14 7l3 3m-7.6.6l-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814"></path>
                </svg>
              </div>
              <h3 className="section-subtitle">Non-Profit Explorer</h3>
              <p className="section-content">
                Navigate the unique structural needs of mission-driven ventures.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="process-section">
        <div className="process-container">
          <div className="process-header">
            <h2 className="section-title">How Pathwise Works</h2>
            <p className="section-content">
              A calm, step-by-step approach to building your foundation.
            </p>
          </div>
          <div className="process-steps">
            <div className="step-item">
              <div className="step-number">
                <span>01</span>
              </div>
              <h3 className="section-subtitle">Explore</h3>
              <p className="section-content">
                Browse visual maps of different business models and their
                implications.
              </p>
            </div>
            <div className="step-divider"></div>
            <div className="step-item">
              <div className="step-number">
                <span>02</span>
              </div>
              <h3 className="section-subtitle">Map</h3>
              <p className="section-content">
                Map out your specific decisions and see how they impact your
                path.
              </p>
            </div>
            <div className="step-divider"></div>
            <div className="step-item">
              <div className="step-number">
                <span>03</span>
              </div>
              <h3 className="section-subtitle">Act</h3>
              <p className="section-content">
                Get a clear list of next steps, from templates to community
                support.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="entry-section">
        <div className="entry-container">
          <div className="entry-grid">
            <div className="entry-card">
              <h3 className="section-subtitle">Start a Side Hustle</h3>
              <p className="section-content">
                Low-risk ways to test your ideas and earn your first dollar.
              </p>
              <a href="#">
                <div className="btn-sm home-btn btn-primary btn">
                  <span>Launch Today</span>
                </div>
              </a>
            </div>
            <div className="entry-card">
              <h3 className="section-subtitle">Form a Legal Structure</h3>
              <p className="section-content">
                Understand the difference between Sole Prop, LLC, and S-Corp.
              </p>
              <a href="#">
                <div className="btn-sm home-btn btn btn-secondary">
                  <span>Compare Structures</span>
                </div>
              </a>
            </div>
            <div className="entry-card">
              <h3 className="section-subtitle">Manage Money Decisions</h3>
              <p className="section-content">
                When to open a bank account and how to track early expenses.
              </p>
              <a href="#">
                <div className="btn-accent btn-sm home-btn btn">
                  <span>View Money Map</span>
                </div>
              </a>
            </div>
            <div className="entry-card">
              <h3 className="section-subtitle">First-Time Founder Guide</h3>
              <p className="section-content">
                A comprehensive checklist for your first 30 days of business.
              </p>
              <a href="#">
                <div className="btn-outline btn-sm home-btn btn">
                  <span>Get the Guide</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="tools-section">
        <div className="tools-container">
          <div className="tools-header">
            <h2 className="section-title">Educational Resources</h2>
            <p className="section-content">
              Designed for learning, not just doing. We provide the map, you
              drive the car.
            </p>
          </div>
          <div className="tools-grid">
            <div className="tool-item">
              <div className="tool-icon">
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewbox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zm.894.211v15M9 3.236v15"></path>
                </svg>
              </div>
              <h3 className="section-subtitle">Visual Decision Maps</h3>
              <p className="section-content">
                See the ripple effects of every choice before you make it final.
              </p>
            </div>
            <div className="tool-item">
              <div className="tool-icon">
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewbox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"></path>
                </svg>
              </div>
              <h3 className="section-subtitle">Simplified Templates</h3>
              <p className="section-content">
                Plain-English templates for planning and internal tracking.
              </p>
            </div>
            <div className="tool-item">
              <div className="tool-icon">
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewbox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 12a9 9 0 0 0-9-9a9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                    <path d="M3 3v5h5m-5 4a9 9 0 0 0 9 9a9.75 9.75 0 0 0 6.74-2.74L21 16"></path>
                    <path d="M16 16h5v5"></path>
                    <circle r="1" cx="12" cy="12"></circle>
                  </g>
                </svg>
              </div>
              <h3 className="section-subtitle">Progress Trackers</h3>
              <p className="section-content">
                Keep track of your learning journey and business milestones.
              </p>
            </div>
            <div className="tool-item">
              <div className="tool-icon">
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewbox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="m8 9l5 5v7H8v-4m0 4H3v-7l5-5m1 1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17h-8m0-14v.01M17 7v.01M17 11v.01M17 15v.01"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <h3 className="section-subtitle">Community Support</h3>
              <p className="section-content">
                Connect with others at your stage to share experiences and
                reduce fear.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="testimonials-section">
        <div className="testimonials-container">
          <div className="testimonials-header">
            <h2 className="section-title">Voices from the Path</h2>
          </div>
          <div id="testimonialCarousel" className="carousel-outer">
            <div className="carousel-track">
              <div className="testimonial-card">
                <p className="section-content">
                  &quot;Pathwise took the fear out of starting. I finally
                  understood why an LLC mattered for my design business without
                  the legal jargon.&quot;
                </p>
                <div className="testimonial-author">
                  <span className="author-name">Sarah J.</span>
                  <span className="author-role">Freelance Designer</span>
                </div>
              </div>
              <div className="testimonial-card">
                <p className="section-content">
                  &quot;As a student, I was overwhelmed by tax talk. The visual
                  maps showed me exactly what I needed to care about now versus
                  later.&quot;
                </p>
                <div className="testimonial-author">
                  <span className="author-name">Marcus K.</span>
                  <span className="author-role">Computer Science Student</span>
                </div>
              </div>
              <div className="testimonial-card">
                <p className="section-content">
                  &quot;The side hustle pathway gave me the confidence to launch
                  my Etsy shop. It felt like having a calm mentor by my
                  side.&quot;
                </p>
                <div className="testimonial-author">
                  <span className="author-name">Elena R.</span>
                  <span className="author-role">Creative Founder</span>
                </div>
              </div>
            </div>
            <div className="carousel-controls">
              <button
                id="prevBtn"
                aria-label="Previous testimonial"
                className="carousel-btn prev"
              >
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewbox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m15 18-6-6 6-6"></path>
                </svg>
              </button>
              <button
                id="nextBtn"
                aria-label="Next testimonial"
                className="next carousel-btn"
              >
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewbox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="video-section">
        <div className="video-bg-wrapper">
          <video
            src="https://videos.pexels.com/video-files/8048324/8048324-hd_1920_1080_25fps.mp4"
            loop="true"
            muted="true"
            poster="https://images.pexels.com/videos/8048324/pictures/preview-0.jpeg"
            autoPlay="true"
            playsInline="true"
            className="hero-video"
          ></video>
          <div className="video-overlay"></div>
        </div>
        <div className="video-content">
          <h2 className="home-hero-title hero-title">A Calm Walkthrough</h2>
          <p className="hero-subtitle home-hero-subtitle">
            See how Pathwise helps you pick a path and reduces the friction of
            starting something new.
          </p>
          <div className="video-actions">
            <button
              id="playVideoBtn"
              className="btn-accent home-btn btn btn-lg"
            >
              Watch the Journey
            </button>
          </div>
          <span className="disclaimer-text">
            Pathwise provides educational content, not legal or tax advice.
          </span>
        </div>
      </section>
      <section className="final-cta-section">
        <div className="final-cta-container">
          <div className="cta-card">
            <div className="cta-content">
              <h2 className="section-title">Ready to Start?</h2>
              <p className="section-content">
                Take your first small step today. Explore our pathways or join
                our beginner-friendly community.
              </p>
              <div className="cta-buttons">
                <a href="#">
                  <div className="home-btn btn-primary btn btn-lg">
                    <span>Explore Pathways</span>
                  </div>
                </a>
                <a href="#">
                  <div className="home-btn btn btn-secondary btn-lg">
                    <span>Join Community</span>
                  </div>
                </a>
                <a href="#">
                  <div className="btn-outline home-btn btn btn-lg">
                    <span>Free Resources</span>
                  </div>
                </a>
              </div>
            </div>
            <div className="cta-notice">
              <p className="section-content">
                <span className="home-text22">Important Reminder:</span>
                <span>
                  {' '}
                  Pathwise is an educational platform. We do not provide legal
                  or tax advice. Always consult with a professional for your
                  specific situation.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="home-container2">
        <div className="home-container3">
          <Script
            html={`<script defer data-name="pathwise-interactions">
(function(){
  // Testimonial Carousel Logic
  const track = document.querySelector(".carousel-track")
  const prevBtn = document.getElementById("prevBtn")
  const nextBtn = document.getElementById("nextBtn")
  const cards = document.querySelectorAll(".testimonial-card")

  if (track && prevBtn && nextBtn) {
    let index = 0

    const updateCarousel = () => {
      const cardWidth = cards[0].offsetWidth + 24 // Width + gap
      track.style.transform = \`translateX(-\${index * cardWidth}px)\`
    }

    nextBtn.addEventListener("click", () => {
      const maxIndex = window.innerWidth > 991 ? cards.length - 2 : cards.length - 1
      if (index < maxIndex) {
        index++
        updateCarousel()
      } else {
        index = 0 // Loop back
        updateCarousel()
      }
    })

    prevBtn.addEventListener("click", () => {
      if (index > 0) {
        index--
        updateCarousel()
      } else {
        const maxIndex = window.innerWidth > 991 ? cards.length - 2 : cards.length - 1
        index = maxIndex // Go to end
        updateCarousel()
      }
    })

    // Responsive adjustment
    window.addEventListener("resize", updateCarousel)
  }

  // Video Button Interaction
  const playBtn = document.getElementById("playVideoBtn")
  if (playBtn) {
    playBtn.addEventListener("click", () => {
      const video = document.querySelector(".hero-video")
      if (video) {
        if (video.paused) {
          video.play()
          playBtn.textContent = "Pause Journey"
        } else {
          video.pause()
          playBtn.textContent = "Watch the Journey"
        }
      }
    })
  }

  // Scroll Reveal Animation (Simple Level Medium)
  const revealElements = document.querySelectorAll(".pathway-card, .step-item, .entry-card, .tool-item")

  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.9

    revealElements.forEach((el) => {
      const top = el.getBoundingClientRect().top
      if (top < triggerBottom) {
        el.style.opacity = "1"
        el.style.transform = "translateY(0)"
      }
    })
  }

  // Initial styles for reveal
  revealElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "all 0.6s ease-out"
  })

  window.addEventListener("scroll", revealOnScroll)
  revealOnScroll() // Run once on load
})()
</script>`}
          ></Script>
        </div>
      </div>
      <Footer></Footer>
      <a href="https://play.teleporthq.io/signup">
        <div aria-label="Sign up to TeleportHQ" className="home-container4">
          <svg
            width="24"
            height="24"
            viewBox="0 0 19 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="home-icon42"
          >
            <path
              d="M9.1017 4.64355H2.17867C0.711684 4.64355 -0.477539 5.79975 -0.477539 7.22599V13.9567C-0.477539 15.3829 0.711684 16.5391 2.17867 16.5391H9.1017C10.5687 16.5391 11.7579 15.3829 11.7579 13.9567V7.22599C11.7579 5.79975 10.5687 4.64355 9.1017 4.64355Z"
              fill="#B23ADE"
            ></path>
            <path
              d="M10.9733 12.7878C14.4208 12.7878 17.2156 10.0706 17.2156 6.71886C17.2156 3.3671 14.4208 0.649963 10.9733 0.649963C7.52573 0.649963 4.73096 3.3671 4.73096 6.71886C4.73096 10.0706 7.52573 12.7878 10.9733 12.7878Z"
              fill="#FF5C5C"
            ></path>
            <path
              d="M17.7373 13.3654C19.1497 14.1588 19.1497 15.4634 17.7373 16.2493L10.0865 20.5387C8.67402 21.332 7.51855 20.6836 7.51855 19.0968V10.5141C7.51855 8.92916 8.67402 8.2807 10.0865 9.07221L17.7373 13.3654Z"
              fill="#2874DE"
            ></path>
          </svg>
          <span className="home-text24">Built in TeleportHQ</span>
        </div>
      </a>
    </div>
  )
}

export default Home
