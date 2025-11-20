import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const projects = [
{
  title: "Web Analysis",
  category: "Web Development",
  slug: "web-development",
  image:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&auto=format&fit=crop&q=80",
  description: `
Web Analysis is an extensive and highly sophisticated platform designed to help businesses, organizations, and individual website owners gain a deep understanding of their online presence. The system is equipped with advanced tools that track and monitor user behavior, traffic sources, engagement metrics, conversion rates, and other essential performance indicators across websites, apps, and digital campaigns.

The platform provides an interactive and intuitive dashboard that allows teams to visualize data trends, identify bottlenecks in user flow, and detect patterns in customer interactions. Beyond raw data collection, Web Analysis leverages AI-powered predictive analytics to forecast user behavior, allowing businesses to anticipate changes in traffic, adjust marketing strategies, and make proactive, data-driven decisions.  

Additionally, the platform integrates SEO performance tracking, competitor benchmarking, content performance evaluations, and audience segmentation. These features enable marketers and web developers to refine content, optimize user experience, and enhance overall engagement. With real-time alerts and customizable reports, the system ensures immediate notification of significant traffic fluctuations, potential issues, or anomalies in user activity.  

Security and collaboration are also prioritized, with multi-level access controls and team management features to ensure sensitive information is protected while promoting effective cross-departmental collaboration. Ultimately, Web Analysis empowers businesses to improve ROI, increase user retention, and maintain a competitive edge by offering a holistic and intelligent view of all digital touchpoints.  
`
},
{
  title: "Creative UI/UX System",
  category: "UI/UX Design",
  slug: "ui-ux-design",
  image:
    "https://images.unsplash.com/photo-1624996379697-f01d168b1a52?w=1600&auto=format&fit=crop&q=80",
  description: `
Creative UI/UX System is an advanced framework designed to enable designers, developers, and product teams to create visually compelling and highly intuitive digital experiences. The system emphasizes the intersection of aesthetic design and functional usability, ensuring that every interface is not only beautiful but also easy to navigate and engaging for end users.

The platform guides teams through every stage of the design process—from research, ideation, and wireframing to high-fidelity prototyping, interactive testing, and final implementation. It includes extensive tools for user behavior analysis, usability testing, and accessibility compliance, helping designers create interfaces that work seamlessly across all devices and meet diverse user needs.

Creative UI/UX System also promotes collaboration between cross-functional teams by offering integrated feedback mechanisms, component libraries, and design guidelines that ensure consistency and efficiency. Its focus on empathy-driven design helps create meaningful interactions that delight users while driving business objectives. With prebuilt templates, modular design elements, and an adaptable workflow, the platform empowers teams to innovate rapidly and produce exceptional products that stand out in a competitive digital landscape.

Beyond practical design, Creative UI/UX System fosters creativity by encouraging experimentation with layouts, animations, and interaction patterns. The result is a comprehensive tool that not only improves usability but also elevates the overall brand experience, leaving a lasting impression on users.
`
},
{
  title: "Fitness Lifestyle App",
  category: "Mobile App",
  slug: "mobile-app",
  image:
    "https://images.unsplash.com/photo-1551650975-87deedd944c3?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9iaWxlJTIwYXBwfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000",
  description: `
Fitness Lifestyle App is a comprehensive mobile application designed to support users in achieving a healthier, more balanced lifestyle. It combines physical training, nutrition tracking, mental wellness, and social engagement features to create a complete health ecosystem that encourages consistency and accountability.

The app provides personalized workout plans tailored to individual fitness levels, goals, and available equipment. Users can track their daily activity, monitor progress with detailed analytics, and receive AI-powered recommendations to optimize routines over time. Nutritional guidance includes meal tracking, calorie counting, and diet suggestions, while wellness features offer guided meditations, stress reduction techniques, and habit-building tools.

A key component of the Fitness Lifestyle App is its community-driven engagement. Users can join groups, participate in challenges, share achievements, and receive encouragement from peers. Gamification elements like points, badges, and milestone rewards make the fitness journey motivating and enjoyable.

Additionally, the app emphasizes holistic wellness by monitoring sleep patterns, recovery times, and overall lifestyle habits. By integrating data-driven insights with user-friendly design, the Fitness Lifestyle App enables users to take charge of their health, improve daily habits, and sustain long-term wellbeing.
`
},
{
  title: "Cyber Security Core",
  category: "Cyber Security",
  slug: "cyber-security",
  image:
    "https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?w=1600&auto=format&fit=crop&q=80",
  description: `
Cyber Security Core is a high-performance security platform built to protect organizations from modern cyber threats. It offers a comprehensive suite of tools for threat detection, risk assessment, data encryption, intrusion prevention, and incident response, ensuring that sensitive information remains secure across networks, applications, and endpoints.

The platform utilizes artificial intelligence and machine learning to identify suspicious activity, predict potential threats, and provide actionable insights to IT teams. Real-time monitoring dashboards display network activity, vulnerability alerts, and security breaches, enabling immediate response and minimizing potential damage.

Cyber Security Core also addresses regulatory compliance requirements by providing reporting, auditing, and governance tools aligned with GDPR, HIPAA, ISO 27001, and other industry standards. Organizations can implement customizable security policies, enforce access controls, and ensure that all employees follow best practices for cybersecurity hygiene.

In addition to technical protections, Cyber Security Core includes educational modules to increase security awareness across the organization. By combining advanced technology, strategic insight, and operational guidance, the platform helps businesses maintain a resilient digital environment, protect assets from attacks, and safeguard trust with their customers.
`
},
{
  title: "Marketing Analysis",
  category: "Digital Marketing",
  slug: "digital-marketing",
  image:
    "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1600&auto=format&fit=crop&q=80",
  description: `
Marketing Analysis is a comprehensive platform that provides organizations with a deep understanding of consumer behavior, market trends, and campaign performance. By integrating data from websites, social media, email campaigns, and paid advertising, it allows businesses to track engagement, optimize strategy, and improve ROI with precision.

The platform features advanced analytics, including customer segmentation, trend forecasting, conversion tracking, and competitor benchmarking. Users can generate interactive dashboards, monitor real-time campaign performance, and receive alerts for anomalies or significant changes in audience behavior. These insights help marketers make informed decisions and adjust strategies proactively.

Marketing Analysis also supports content optimization by identifying high-performing messages, channels, and timing for engagement. Its predictive capabilities allow businesses to anticipate audience needs, refine targeting, and enhance customer acquisition and retention efforts. The system promotes collaboration among marketing, sales, and product teams, ensuring alignment and transparency across campaigns. Ultimately, Marketing Analysis empowers organizations to execute smarter marketing strategies that drive sustainable growth and brand loyalty.
`
},
{
  title: "Keyword Analysis",
  category: "Keyword Research",
  slug: "keyword-research",
  image:
    "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1600&auto=format&fit=crop&q=80",
  description: `
Keyword Analysis is a powerful research platform designed to help marketers, SEO specialists, and content creators identify the most effective search terms to boost visibility and traffic. The system analyzes search volume, competition, keyword trends, user intent, and related queries across multiple regions and industries, offering a holistic view of the keyword landscape.

The platform allows users to group keywords by relevance, track rankings over time, and discover untapped opportunities for both organic and paid search campaigns. Advanced analytics provide insights into competitors’ strategies, enabling teams to make informed decisions and refine content strategies for maximum impact.

Keyword Analysis also generates actionable recommendations for website content, blog posts, and advertising campaigns, ensuring that every piece of content is optimized for search engines and audience engagement. With visual dashboards, detailed reporting, and predictive trend analysis, the platform empowers marketers to drive sustained growth, improve SEO performance, and achieve higher visibility in a highly competitive digital environment.
`
},

];

const ProjectPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.slug === slug);

  if (!project)
    return <h2 className="mt-20 text-2xl text-center text-red-500">Project not found!</h2>;

  return (
    <div className="min-h-screen px-4 text-gray-900 sm:px-6">
      <div className="flex flex-col gap-12 py-20 mx-auto max-w-7xl lg:flex-row lg:gap-20">
        {/* ===== Left Column: Other Projects (Sticky) ===== */}
        <div className="lg:w-1/3 lg:sticky lg:top-20">
          <h2 className="mb-6 text-3xl font-extrabold text-blue-900">Other Projects</h2>
          <div className="space-y-4 sm:space-y-6">
            {projects
              .filter((p) => p.slug !== slug)
              .map((p) => (
                <div
                  key={p.slug}
                  onClick={() => navigate(`/projects/${p.slug}`)}
                  className="flex items-start gap-3 p-3 transition border border-gray-300 rounded-lg cursor-pointer hover:shadow-lg hover:border-green-500"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="object-cover w-16 h-16 rounded-md sm:w-20 sm:h-20"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-black sm:text-base">{p.title}</h4>
                    <span className="text-xs text-gray-500 sm:text-sm">{p.category}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* ===== Right Column: Main Project ===== */}
        <div className="relative flex flex-col gap-6 lg:w-2/3">
          <h1 className="text-3xl font-bold text-green-500 sm:text-4xl">{project.title}</h1>
          <span className="font-semibold uppercase text-basegray-700 text- sm:text-base">{project.category}</span>

          {/* Description Section */}
          <div className="space-y-2 text-sm leading-relaxed text-gray-600 sm:space-y-6 sm:text-lg">
            {project.description.split("\n\n").map((para, idx) => (
              <p key={idx} className="text-base text-justify whitespace-pre-line">{para}</p>
            ))}
          </div>

          {/* Main Project Image */}
          <div className="relative flex justify-center w-full mt-6">
            <div className="relative w-full sm:w-[90%] lg:w-[80%] rounded-3xl overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="object-cover object-center w-full transition-transform duration-500 h-60 sm:h-72 lg:h-80 hover:scale-105"
              />
              {/* Gradient overlay for style */}
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-green-200 to-transparent opacity-30"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;
