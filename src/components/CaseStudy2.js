import React from 'react';

const CaseStudy2 = () => (
  <div className="container py-4">
    {/* Intro Section */}
    <h5>The Brief</h5>
    <p>
      This project involved working with an DevOps team (CI/CD) to incorporate new features into existing registration software. It was important that the software redesign only be changed as needed and not completely redesigned according to the man-hour cost required and the volunteer nature of the organization. It was reported that some users were accidentally clicking off the screen confirmation page before saving progress within a specific time frame (deadline) while using the smartphones.
    </p>
    {/* Section 1 */}
    <img src="/images/case2.1.png" className="img-fluid mb-3" alt="Empathy Map" />
    <h5>Discovery</h5>
    <p>
      I found that it was important to not only understand the software but of course, the user. Meet Jolly Jerry, a user persona who represents our target audience. Jolly Jerry's characteristics, behaviours, and pain points help us empathize with our users and design a solution that meets their needs. In this case, the target users were people who may not be familiar with smartphones, are busy and may not navigate complex user flows well.    </p>

    {/* Section 2 */}
    <img src="/images/case2.2.png" className="img-fluid mb-3" alt="User Flow Mapping" />
    <h5>Mapping</h5>
    <p>
      My user flow mapping helps us visualize the steps Jolly Jerry takes to complete tasks within the registration software. By understanding his journey, we can identify pain points and areas for improvement. This mapping process ensures that our design is aligned with user needs and expectations.
    </p>

    {/* Section 3 */}
    <img src="/images/case2.3.png" className="img-fluid mb-3" alt="Interactive prototypes" />
    <h5>Designing Solutions</h5>
    <p>
      Using Figma, I created a number of wireframe prototypes to visualize and test our design solutions. These prototypes allowed me to iterate and refine our design, ensuring that it meets user needs and is intuitive to use. Through cross-collaborative feedback and iteration, we are continually improving our design. Though the red and green is not my cup of tea (concerns of accessibility and colour blindness) it was requested and is in the process of review, discussion and iteration. 
    </p>

    {/* Section 4 */}
    <img src="/images/case2.4.png" className="img-fluid mb-3" alt="Collaborative Design Process" />
    <h5>Collaborative Design Process</h5>
    <p>
      Our design process is highly collaborative, and we use tools like TRAC ticketing software to track bug fixes and feature requests. This thread shows the conversation and feedback from our team, which helps us refine our design and ensure that it meets user needs. We are committed to continuous improvement and iteration.
    </p>

    {/* Conclusion */}
    <hr className="my-4" />
    <h5>Takeaways</h5>
    <p>
      Our redesign of the registration software puts users at the forefront, tackling specific needs and pain points through a collaborative and iterative design process. This approach ensures an intuitive and efficient experience for both registrars and registering users. The software project as a whole presents an interesting challenge, requiring thoughtful design solutions to accommodate diverse user needs, such as statistical timelines, automated waitlists, and customizable templates. Additionally, the designs consider the global user base, accounting for varied geographical requirements and preferences. As the design continues to evolve, we're excited to see the impact of our user-centred approach on the registration process.    </p>

    {/* Links */}
    <div className="mt-4">
      <h6>Explore More:</h6>
      <ul>
        <li>
          <a href="https://www.figma.com/proto/q4kqZshWKar0I0l5MXsMt8/Untitled?node-id=1-79&t=9P6uNQw7Zpgy6roi-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A79" target="_blank" rel="noopener noreferrer">
            Check my Prototype!
          </a>
        </li>
        <li>
          <a href="https://www.figma.com/board/SfQl96wiawJN93Y1UyJQqg/Userflow-Registration-Confirmation?node-id=36027-160&t=JNyR5oodqo1phrzS-1" target="_blank" rel="noopener noreferrer">
            Here's my User Flow All Mapped Out
          </a>
        </li>
        <li>
          <a href="https://www.figma.com/board/8fIbn3StiqX22iuaVUZGMk/Empathy-Map-Registration-Confirmation?node-id=0-1&t=JNyR5oodqo1phrzS-1" target="_blank" rel="noopener noreferrer">
            The Empathy Map
          </a>
        </li>
      </ul>
    </div>
  </div>
);

export default CaseStudy2;