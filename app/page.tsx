"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => setShowIntro(false), 6000);
  return () => clearTimeout(timer);
}, []);

 
return (
    <main className="site">
     {showIntro && (
  <div className="introScreen">
    <div className="introStar">✦</div>

    <div style={{
      fontSize: "42px",
      fontWeight: "bold",
      letterSpacing: "9px",
      margin: "15px 0 0",
      color: "#d8bd82"
    }}>
      NORTHSTAR
    </div>

    <div style={{
      fontSize: "20px",
      letterSpacing: "8px",
      margin: "8px 0",
      color: "#d8bd82"
    }}>
      REVENUE
    </div>

    <div style={{
      fontSize: "11px",
      letterSpacing: "3px",
      marginTop: "20px",
      color: "white"
    }}>
      BOOKING OPERATIONS & REVENUE SUPPORT
    </div>
  </div>
)}
      <header className="nav">
        <div className="brand">
          <span className="star">✦</span>
          Northstar Revenue
        </div>
        <a className="navlink" href="#service">
          Our Service
        </a>

        <a className="navlink" href="#contact">
  Contact
</a>
      </header>

      <section className="hero">
        <div className="heroText">
          <div className="eyebrow">
            HOTEL BOOKING OPERATIONS
          </div>

          <h1 className="heroTitle">

            Turn more enquiries into{" "}
            <span>bookings.</span>
          </h1>

          <p className="intro heroIntro">
            We help hotels organise booking enquiries,
            manage follow-ups and recover missed
            booking opportunities.
          </p>

          <a className="button" href="#service">
            Explore Our Service →
          </a>
        </div>

        <div className="dashboard">
          <div className="eyebrow">
            NORTHSTAR SYSTEM
          </div>
          <h2>Enquiry Pipeline</h2>
          <div className="item">
            <span>01</span> New enquiry
          </div>
          <div className="item">
            <span>02</span> Follow-up
          </div>
          <div className="item">
            <span>03</span> Booking confirmed
          </div>
          <small>Illustrative workflow</small>
        </div>
      </section>

      <section className="service" id="service">
        <div className="eyebrow">OUR SERVICE</div>
        <h2>Booking Enquiry Recovery</h2>
        <p>
          A structured 14-day booking recovery sprint
          designed to improve enquiry management.
        </p>

        <div className="cards">
          <article>
            <h3>01 — Enquiry Tracking</h3>
            <p>Organise enquiries in one clear system.</p>
          </article>
          <article>
            <h3>02 — Follow-up Workflow</h3>
            <p>Keep track of pending guest follow-ups.</p>
          </article>
          <article>
            <h3>03 — Performance Report</h3>
            <p>Review enquiry activity and booking results.</p>
          </article>
        </div>
      </section>

<section className="why">
  <div className="eyebrow">WHY NORTHSTAR</div>

  <h2>A more organised approach to hotel enquiries.</h2>

  <p className="whyIntro">
    We help hotels bring structure, consistency and
    visibility to their booking enquiry process.
  </p>

  <div className="cards">
    <article>
      <h3>Clear Organisation</h3>
      <p>
        Keep guest enquiries organised in one simple system.
      </p>
    </article>

    <article>
      <h3>Consistent Follow-ups</h3>
      <p>
        Make it easier to identify enquiries that need attention.
      </p>
    </article>

    <article>
      <h3>Better Visibility</h3>
      <p>
        Review enquiry activity and understand booking outcomes.
      </p>
    </article>
  </div>
</section>      
<section className="how">
  <div className="eyebrow">HOW IT WORKS</div>

  <h2>A simple process. Better enquiry management.</h2>

  <div className="cards">
    <article>
      <h3>01 — Review</h3>
      <p>We review your current booking enquiry process and identify gaps.</p>
    </article>

    <article>
      <h3>02 — Organise</h3>
      <p>We organise enquiries and create a clear follow-up workflow.</p>
    </article>

    <article>
      <h3>03 — Improve</h3>
      <p>We track activity and provide a summary of the results.</p>
    </article>
  </div>
</section>
<section className="contact" id="contact">
  <div className="eyebrow">LET'S WORK TOGETHER</div>
  <h2>Ready to recover more booking opportunities?</h2>
  <p>
    Let's discuss how Northstar Revenue can support
    your hotel's booking enquiry management.
  </p>
 <a className="button" href="mailto:northstar.revenue.team@gmail.com">
    Contact Northstar →
  </a>
</section>

<footer>✦ Northstar Revenue</footer>

      <style jsx>{`
        .site {
          min-height: 100vh;
          background: #081323;
          color: #ffffff;
          font-family: Arial, sans-serif;
        }

        .nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px 7%;
          border-bottom: 1px solid #26364d;
        }

        .brand {
          font-size: 22px;
          font-weight: bold;
        }

        .star {
          color: #60a5fa;
          margin-right: 8px;
        }

        .navlink {
          color: #cbd5e1;
          text-decoration: none;
        }

        .hero {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          align-items: center;
          gap: 48px;
          padding: 100px 7%;
          background: linear-gradient(
            135deg, #081323, #102d50
          );
        }

        .eyebrow {
          color: #60a5fa;
          font-size: 13px;
          font-weight: bold;
          letter-spacing: 3px;
        }

        h1 {
          font-size: clamp(42px, 6vw, 80px);
          line-height: 1.05;
          margin: 24px 0;
          font-weight: 800;
        }

        h1 span {
          color: #60a5fa;
        }

        p {
          color: #cbd5e1;
          line-height: 1.6;
        }

        .intro {
          font-size: 20px;
          margin-bottom: 32px;
        }

        .button {
          display: inline-block;
          padding: 16px 26px;
          background: #2563eb;
          color: white;
          border-radius: 10px;
          font-weight: bold;
          text-decoration: none;
        }

        .button:hover {
          background: #1d4ed8;
        }

        .dashboard {
          background: #12233b;
          border: 1px solid #345579;
          border-radius: 20px;
          padding: 28px;
          box-shadow: 0 20px 50px #00000044;
        }

        .item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px;
          margin: 12px 0;
          background: #1b3452;
          border-radius: 10px;
        }

        .item span {
          color: #60a5fa;
          font-weight: bold;
        }

        small {
          color: #94a3b8;
        }
       
      .contact {
  padding: 80px 7%;
  text-align: center;
  background: linear-gradient(135deg, #102d50, #081323);
  border-top: 1px solid #29405e;
}

.contact h2 {
  max-width: 750px;
  margin: 22px auto;
  font-size: clamp(30px, 5vw, 48px);
}

.contact p {
  max-width: 600px;
  margin: 0 auto 30px;
}  
.how {
  padding: 80px 7%;
  background: linear-gradient(135deg, #0b1930, #102d50);
  border-top: 1px solid #29405e;
}

.how h2 {
  max-width: 850px;
  font-size: clamp(30px, 5vw, 46px);
  margin: 20px 0 35px;
}

.how .cards article {
  padding: 28px;
  background: #142b49;
  border: 1px solid #294765;
  border-radius: 16px;
}

.how .cards h3 {
  color: #eaf4ff;
  margin-bottom: 12px;
}

.how .cards p {
  color: #aabbd0;
  line-height: 1.7;
}
.why {
  padding: 80px 7%;
  background: #0b1930;
  border-top: 1px solid #29405e;
}

.why h2 {
  max-width: 750px;
  font-size: clamp(30px, 5vw, 46px);
  margin: 20px 0;
}

.whyIntro {
  max-width: 650px;
  color: #aabbd0;
  line-height: 1.8;
}

.why .cards article {
  padding: 28px;
  background: #142b49;
  border: 1px solid #294765;
  border-radius: 16px;
}

.why .cards h3 {
  color: #eaf4ff;
  margin-bottom: 12px;
}

.why .cards p {
  color: #aabbd0;
  line-height: 1.7;
}
        .service {
          padding: 70px 7%;
        }

        h2 {
          font-size: 32px;
          margin: 18px 0;
        }

        .cards {
          display: grid;
          grid-template-columns:
            repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-top: 32px;
        }

        article {
          background: #12233b;
          border: 1px solid #29405e;
          border-radius: 16px;
          padding: 24px;
        }

        h3 {
          color: #93c5fd;
        }

        footer {
          padding: 28px 7%;
          border-top: 1px solid #26364d;
          color: #94a3b8;
        }

        @media (max-width: 800px) {
          .hero {
            grid-template-columns: 1fr;
            padding: 60px 6%;
          }

          .nav {
            flex-wrap: wrap;
            gap: 12px;
          }

          .cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}
