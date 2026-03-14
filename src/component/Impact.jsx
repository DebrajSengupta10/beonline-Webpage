import React from 'react'
import './Impact.css'

const Impact =() => {
  return (
    <section className="bo-impact-section">
      <div className="bo-impact-container">
        <h2 className="bo-section-title">Our Impact On Clients</h2>

        <div className="bo-impact">
          <div className="bo-impact-card">
            <h1>120%</h1>
            <p>Increase in organic traffic for clients using our SEO solutions.</p>
          </div>

          <div className="bo-impact-card">
            <h1>95%</h1>
            <p>Client satisfaction rate based on long-term partnerships.</p>
          </div>

          <div className="bo-impact-card">
            <h1>80%</h1>
            <p>Boost in conversion rates with optimized paid marketing.</p>
          </div>

          <div className="bo-impact-card">
            <h1>10X</h1>
            <p>Higher engagement through strategic UI/UX improvements.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Impact