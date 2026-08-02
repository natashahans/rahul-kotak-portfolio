export default function ImpactSection() {
  return (
    <section className="impact-section">
      <div className="impact-container">
        <div className="impact-intro">
          <span className="impact-pill">Rahul impact</span>

          <h2 className="impact-heading">
            How we turn ideas
            <br />
            into finished worlds
          </h2>

          <p className="impact-description">
            One visual system, one creative direction and one production
            process — built to move from concept to final delivery.
          </p>
        </div>

        <div className="impact-panel">
          <div className="impact-stats">
            <article className="impact-stat">
              <p className="impact-label">Production efficiency</p>

              <p className="impact-number">
                3<span>×</span>
              </p>

              <p className="impact-stat-copy">
                Faster visual development from concept to final frame.
              </p>
            </article>

            <article className="impact-stat">
              <p className="impact-label">Creative output</p>

              <p className="impact-number">
                20<span>+</span>
              </p>

              <p className="impact-stat-copy">
                Brands supported through CGI, motion and visual direction.
              </p>
            </article>
          </div>

          <div className="impact-process">
            <p className="impact-label">The process</p>

            <h3 className="impact-process-title">
              From direction to delivery in three stages.
            </h3>

            <div className="impact-process-grid">
              <article className="process-step">
                <p className="process-title">Discover</p>

                <p className="process-copy">
                  Define the product, audience, references and visual intent.
                </p>

                <div className="process-line">
                  <span className="process-number"><span>01</span></span>
                  <span className="process-dash" />
                </div>
              </article>

              <article className="process-step">
                <p className="process-title">Build</p>

                <p className="process-copy">
                  Shape the world through modelling, motion, lighting and
                  iteration.
                </p>

                <div className="process-line">
                  <span className="process-number"><span>02</span></span>
                  <span className="process-dash" />
                </div>
              </article>

              <article className="process-step">
                <p className="process-title">Deliver</p>

                <p className="process-copy">
                  Final films, campaign assets and cutdowns prepared for every
                  channel.
                </p>

                <div className="process-line">
                  <span className="process-number"><span>03</span></span>
                  <span className="process-dash" />
                </div>
              </article>
            </div>
          </div>

          <div className="impact-bottom">
            <article className="impact-bottom-item">
              <p className="impact-label">One visual system</p>

              <h3 className="impact-bottom-title">
                No fragmented creative direction.
              </h3>

              <p className="impact-bottom-copy">
                Concept, art direction, animation and finishing stay connected
                throughout the project.
              </p>
            </article>

            <article className="impact-bottom-item">
              <p className="impact-label">Built to ship</p>

              <h3 className="impact-bottom-title">
                Finished work, not endless drafts.
              </h3>

              <p className="impact-bottom-copy">
                Every project is structured around clear milestones, useful
                feedback and final deliverables.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}