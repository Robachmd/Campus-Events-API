import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Discover Events",
    description:
      "Find workshops, seminars, competitions, cultural celebrations, and other activities happening around your campus.",
  },
  {
    number: "02",
    title: "Connect with People",
    description:
      "Explore opportunities to meet students, participate in activities, and become part of your campus community.",
  },
  {
    number: "03",
    title: "Create Experiences",
    description:
      "Organize campus events, share important details, and bring your ideas to life.",
  },
];

const categories = [
  { icon: "🎓", name: "Academic" },
  { icon: "💻", name: "Technology" },
  { icon: "🎨", name: "Arts & Culture" },
  { icon: "⚽", name: "Sports" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="eyebrow">
              YOUR CAMPUS. YOUR COMMUNITY. YOUR EVENTS.
            </span>

            <h1>
              Something exciting is always happening <span>on campus.</span>
            </h1>

            <p>
              Discover whats happening around you. Explore campus events,
              connect with your community, and create experiences worth
              remembering.
            </p>

            <div className="hero-actions">
              <Link href="/events" className="button button-primary">
                Explore Events <span>→</span>
              </Link>

              <Link href="/events/create" className="button button-outline">
                Create an Event
              </Link>
            </div>

            <div className="hero-note">
              <span className="note-dot" />
              Discover. Participate. Create.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-main">
              <div className="visual-top">
                <span className="visual-label">CAMPUS LIFE</span>
                <span className="visual-symbol">✳</span>
              </div>

              <div className="visual-illustration">
                <div className="illustration-circle circle-one" />
                <div className="illustration-circle circle-two" />
                <div className="illustration-card card-one">
                  <span>🎤</span>
                  <small>Talks & workshops</small>
                </div>
                <div className="illustration-card card-two">
                  <span>🎨</span>
                  <small>Creative events</small>
                </div>
                <div className="illustration-card card-three">
                  <span>⚽</span>
                  <small>Campus activities</small>
                </div>
                <div className="illustration-center">C</div>
              </div>

              <div className="visual-bottom">
                <span>MAKE EVERY CAMPUS DAY COUNT.</span>
                <span>01 — 03</span>
              </div>
            </div>

            <div className="floating-note">
              <span className="floating-icon">✦</span>
              <div>
                <strong>Find your next experience</strong>
                <small>It starts here.</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="category-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE YOUR INTERESTS</span>
              <h2>Something for everyone.</h2>
            </div>
            <Link href="/events" className="text-link">
              View all events →
            </Link>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <Link href="/events" className="category-card" key={category.name}>
                <span className="category-icon">{category.icon}</span>
                <span>{category.name}</span>
                <span className="category-arrow">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="features-heading">
            <span className="eyebrow">MORE THAN JUST EVENTS</span>
            <h2>Make campus life <span>more meaningful.</span></h2>
            <p>
              Campus Fair makes it easier for students and organizers to
              discover opportunities and bring campus communities together.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <span className="feature-number">{feature.number}</span>
                <div className="feature-line" />
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="organizer-section">
        <div className="container organizer-content">
          <div>
            <span className="eyebrow">HAVE AN IDEA?</span>
            <h2>Bring your next campus event to life.</h2>
            <p>
              Have a workshop, competition, seminar, or celebration to
              organize? Share it with your campus community.
            </p>
          </div>

          <Link href="/events/create" className="button button-light">
            Create Your Event <span>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}