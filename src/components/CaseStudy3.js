import React from 'react';

const CaseStudy3 = () => (
  <div className="container py-4">
    {/* Intro Section */}
    <h5>The Brief</h5>
    <p>
      With my Meta certification fresh in mind, I seized the opportunity to rebuild my website from scratch, applying my newfound skills to create a sleek and modern online presence. I leveraged React.js to build a dynamic web app, utilizing Visual Studio Code as my development environment and GitHub for version control. Netlify provided a seamless hosting experience, allowing me to focus on design and development. As my portfolio continues to evolve, I look forward to refining the design, adding new features, and showcasing my work in the best possible light.    </p>
    {/* Section 1 */}
    <img src="/images/case3.1.jpg" className="img-fluid mb-3" alt="User research visuals" />
    <h5>Discovery</h5>
    <p>
      In the initial stages of designing this web app, I created wireframes to visualize the layout and user flow. This helped me to identify potential issues and make informed design decisions. The wireframes were created using Figma, and they played a crucial role in shaping the final design of the app.
    </p>

    {/* Section 2 */}
    <img src="/images/case3.2.png" className="img-fluid mb-3" alt="Low to high fidelity wireframes" />
    <h5>The Challenge</h5>
    <p>
      One of the biggest challenges I faced was formatting and layout issues. Building the modal window gallery component/s from scratch proved particularly tricky, requiring experimentation with different coding approaches and extensive troubleshooting. I tried various solutions, including using sub-components and media queries, but struggled to achieve a responsive design that met my requirements. Another issue was style conflicts.   </p>

    {/* Section 3 */}
    <img src="/images/case3.3.png" className="img-fluid mb-3" alt="Interactive prototypes" />
    <h5>The Solution</h5>
    <p>
      To resolve the formatting issues, I rebuilt the components using Bootstrap, which provided a helpful framework for styling. I also utilized Chrome's developer tools to analyze the elements and identify the root cause of the problem – a conflict between global styles and specific stylesheets. This approach allowed me to pinpoint and fix the issue.    </p>

    {/* Section 4 */}
    <img src="/images/case3.4.png" className="img-fluid mb-3" alt="Launch analytics dashboard" />
    <h5>Responsiveness</h5>
    <p>
      As part of the design process, I have been working to ensure that the web app is responsive and works well on different devices and screen sizes, however, it is a work in progress. This image shows the app's layout on a mobile device, demonstrating how the design adapts to smaller screens. The responsive design is achieved using CSS media queries and flexible layouts.
    </p>

    {/* Takeaways */}
    <hr className="my-4" />
    <h5>Takeaways</h5>
    <p>
      Building this React.js web app has deepened my expertise in front-end development and UX design, allowing me to hone my skills in creating intuitive interfaces and efficient code. I enjoyed the problem-solving process, breaking down complex issues and finding effective solutions. This project showcases my design and implementation capabilities, and I'm excited to continue iterating and exploring new ways to enhance its functionality and user experience. As a work in progress, I'll apply future learnings to refine the app's features, animations, and add content, further developing my portfolio. Specifically, there is still some styling that can be tightened up and I'd like to improve on and play with the typography hierarchy.
    </p>

    {/* Links */}
    <div className="mt-4">
      <h6>Explore More:</h6>
      <ul>
        <li>
          <a href="https://github.com/pseasty/Prizmpix-Website" target="_blank" rel="noopener noreferrer">
            Check my Github Projects!
          </a>
        </li>
      </ul>
    </div>
  </div>
);

export default CaseStudy3;