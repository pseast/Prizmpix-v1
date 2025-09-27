import React from 'react';

const CaseStudy1 = () => (
  <div className="container py-4">
    {/* Intro Section */}
    <h5>The Brief</h5>
    <p>
      This project involved rebuilding the Equality Fashion Week website to improve accessibility, user experience, and modern design. Our goal was to create a website that would engage users and provide a seamless experience.
    </p>
    {/* Section 1 */}
    <img src="/images/case1.1.png" className="img-fluid mb-3" alt="User research visuals" />
    <h5>Discovery</h5>
    <p>
      Interviews with the client, user research, and competitor analysis informed the design process. The discovery phase helped uncover user goals and frustrations, guiding our UX direction.
    </p>
    {/* Section 2 */}
    <img src="/images/case1.2.jpeg" className="img-fluid mb-3" alt="Low to high fidelity wireframes" />
    <h5>Mapping</h5>
    <p>
      Low-fidelity wireframes were created to map out structure and flow. These were later refined into high-fidelity designs using Framer, incorporating feedback from usability testing.
    </p>

    {/* Section 3 */}
    <img src="/images/case1.3.2.png" className="img-fluid mb-3" alt="Interactive prototypes" />
    <h5>Honing</h5>
    <p>
      Interactive prototypes allowed real-time testing on different devices. Iterative testing revealed accessibility improvements and performance tweaks before hand-off.
    </p>

    {/* Section 4 */}
    <img src="/images/case1.4.png" className="img-fluid mb-3" alt="Launch analytics dashboard" />
    <h5>Launch</h5>
    <p>
      The final site was launched with integrated analytics, tracking engagement and user behavior. Key performance indicators showed significant improvement within weeks.
    </p>

    {/* Takeaways */}
    <hr className="my-4" />
    <h5>Takeaways</h5>
    <p>
      The redesign successfully achieved the client’s goals: a modern, accessible site with better mobile performance and increased user engagement. However, I later discovered that the client had trouble keeping up with the site's maintenance and managing the project's scope. I found it challenging to keep up with the last-minute nature of the project and would have approached the project in a more structured way if I had known more before taking it on.    </p>

    {/* Links */}
    <div className="mt-4">
      <h6>Explore More:</h6>
      <ul>
        <li>
          <a href="https://special-channel-275950.framer.app" target="_blank" rel="noopener noreferrer">
            Initial prototype
          </a>
        </li>
        <li>
          <a href="https://jolly-evolution-401688.framer.app" target="_blank" rel="noopener noreferrer">
            Iteration based on feedback
          </a>
        </li>
      </ul>
    </div>
  </div>
);

export default CaseStudy1;