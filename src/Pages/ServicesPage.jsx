import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

// ✅ Static cards moved outside component (no ESLint dependency warning)
const cards = [
  {
    id: 1,
    title: "Software Development",
    slug: "software-development",
    imageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    icon: "💻",
    iconColor: "bg-gradient-to-r from-purple-500 to-indigo-900",
    description: (
      <div className="space-y-4">
        <p className="text-gray-700">
          <strong className="text-indigo-800">Innovative Software Solutions for Modern Businesses</strong><br />
          At our company, we create software that transforms businesses. From automating workflows to enabling smart analytics, our solutions are designed to solve real-world problems efficiently and creatively.
        </p>

        <p className="text-gray-700">
          <strong className="text-indigo-800">Tailored for Your Business Challenges</strong><br />
          Every organization has unique challenges. Our software development process starts with understanding your business objectives and crafting solutions that maximize efficiency, minimize costs, and improve decision-making.
        </p>

        <p className="text-gray-700">
          <strong className="text-indigo-800">Cutting-Edge Technology Stack</strong><br />
          Leveraging modern frameworks and platforms like React, Node.js, Python, .NET, and cloud technologies, we ensure your software is robust, scalable, and future-ready.
        </p>

        <p className="text-gray-700">
          <strong className="text-indigo-800">User-Centric Design</strong><br />
          We focus on building software that users love. Intuitive interfaces, smooth workflows, and visually appealing dashboards make sure your team and customers have a seamless experience.
        </p>

        <p className="text-gray-700">
          <strong className="text-indigo-800">Agile and Transparent Development</strong><br />
          Our agile methodology guarantees frequent updates, active collaboration, and rapid iterations. You’re always in control and informed about your project’s progress.
        </p>

        <p className="text-gray-700">
          <strong className="text-indigo-800">End-to-End Software Services</strong><br />
          We cover the full spectrum of software development:
        </p>

        <ul className="text-gray-700 list-disc list-inside">
          <li>Custom Application Development</li>
          <li>Enterprise Software Solutions</li>
          <li>Mobile App Development (iOS & Android)</li>
          <li>Web Applications & SaaS Platforms</li>
          <li>Cloud Solutions & API Integrations</li>
          <li>Data Analytics and AI-Powered Software</li>
        </ul>

        <p className="text-gray-700">
          <strong className="text-indigo-800">Focused on Growth and Innovation</strong><br />
          Beyond coding, our goal is to empower your business. We provide solutions that scale with your growth, integrate with future technologies, and open doors to innovation.
        </p>

        <p className="text-gray-700">
          <strong className="text-indigo-800">Why Our Company Stands Out</strong><br />
          A problem-solving mindset, creative solutions, and a commitment to excellence make us a trusted partner in software development. We don’t just build software; we create tools that drive impact.
        </p>

        <p className="text-gray-700">
          <strong className="text-indigo-800">Get Started with a Smart Solution</strong><br />
          Have a business challenge in mind? Let’s design software that solves it elegantly. Reach out today and take the first step toward smarter operations and better outcomes.
        </p>

        <p className="text-gray-700">
          <strong className="text-indigo-800">Frequently Asked Questions</strong><br />
          <strong className="text-green-600">Q: What Makes Your Software Solutions Unique?</strong><br />
          We combine creativity, technology, and business understanding to deliver software that not only works but also drives measurable results.<br /><br />

          <strong className="text-green-600">Q: Do You Support Multiple Platforms?</strong><br />
          Yes! We develop software for web, mobile, and cloud platforms, ensuring seamless performance across devices.<br /><br />

          <strong className="text-green-600">Q: Can You Handle Large Enterprise Projects?</strong><br />
          Absolutely. We have experience building enterprise-grade applications that are secure, scalable, and maintainable.<br /><br />

          <strong className="text-green-600">Q: How Do You Ensure Quality?</strong><br />
          Rigorous testing, code reviews, and iterative development ensure your software is reliable, performant, and bug-free.<br /><br />

          <strong className="text-green-600">Q: Will the Software Evolve With My Business?</strong><br />
          Yes, we design solutions with scalability and adaptability in mind, so your software grows with your business.
        </p>
      </div>
    )
  },
  {
    id: 2,
    title: "Website Development",
    slug: "website-development",
    imageUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    icon: "🌐",
    iconColor: "bg-gradient-to-r from-green-500 to-blue-900",
    description: (
      <div className="space-y-4">
        <p className="text-gray-700">
          <strong className="text-blue-800">Comprehensive Website Development Company in Kolkata</strong><br />
          Welcome to our company, your premier website development company in Kolkata. Our expertise lies in providing modern web development solutions customized to meet your company's demands. Our expertise spans a wide range of services, ensuring that your online presence is not only functional but also exceptional.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Advanced Features for Your Website</strong><br />
          In today's digital landscape, having a website with advanced features is crucial for staying ahead of the competition. We integrate the latest technologies to enhance your website’s performance. From interactive elements to advanced security protocols, we ensure that your website stands out.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Customized Design Options</strong><br />
          Every business is unique. Our website development company offers customized design options that reflect your brand identity and resonate with your target audience. Our designs are not just aesthetically pleasing but also optimized for functionality and user experience.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Professional Look and Feel</strong><br />
          A professional look and feel are essential for establishing credibility and trust. Our team of expert designers and developers work together to create websites with a polished, professional appearance. Whether you’re looking for a sleek corporate website or a dynamic e-commerce platform, we deliver designs that impress.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Expert Guidance and Support</strong><br />
          Navigating the complexities of web development can be daunting. Our team is dedicated to answering your questions, offering solutions, and ensuring your website aligns with your business goals.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Scalable Solutions for Growth</strong><br />
          Your website should grow with your business. We build scalable solutions that allow your website to evolve as your business expands. From adding new features to upgrading existing functionalities, we ensure that your website adapts to your changing needs.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Comprehensive Web Development Services</strong><br />
          Our comprehensive web development services cover every aspect of website creation and maintenance:
        </p>

        <ul className="text-gray-700 list-disc list-inside">
          <li>Website design</li>
          <li>Front-end development</li>
          <li>Back-end development</li>
          <li>E-commerce development</li>
          <li>CMS development</li>
          <li>Web Application Development</li>
        </ul>

        <p className="text-gray-700">
          <strong className="text-blue-800">Web Design and SEO</strong><br />
          A visually appealing website is only effective if it reaches your audience. We combine web design with search engine optimization (SEO) to improve your website’s visibility in search engines.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Responsive Web Design</strong><br />
          We create websites that provide an optimal viewing experience across all devices and screen sizes.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Industry-Specific Solutions</strong><br />
          Different industries have unique requirements. We develop industry-specific solutions that cater to your sector’s standards and expectations.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Understanding Website Development Costs</strong><br />
          Our pricing structure provides value for your investment while maintaining high standards of quality.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Business Website Design</strong><br />
          We offer business website design services that help establish your brand, engage your audience, and drive growth.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Why Choose Our Company?</strong><br />
          Expertise and experience in delivering high-quality web solutions.<br />
          Customized services to fulfill your unique requirements.<br />
          Comprehensive support all the way through the development phase and beyond.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Get Started Today</strong><br />
          Ready to transform your online presence? Contact us to discuss your project, and let’s create a website that sets you apart from the competition.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Frequently Asked Questions</strong><br />
          <strong className="text-green-600">Q: Why Is Our Company the Greatest Indian Website Development Company?</strong><br />
          Despite the abundance of alternatives, our imagination is limitless. Offering important services like developing incredibly user-friendly, SEO-friendly, and artistically crafted website designs gives us a competitive edge.<br /><br />

          <strong className="text-green-600">Q: What Kinds of Websites Do Kolkata Website Designers Assist In Creating?</strong><br />
          We provide mobile app development, website redesign, e-commerce website development, custom website design, and website maintenance services.<br /><br />

          <strong className="text-green-600">Q: Can I Access the Website's Backend?</strong><br />
          Yes, and if you need help, our team guides you through the process.<br /><br />

          <strong className="text-green-600">Q: Do We Have an SEO-Friendly Website?</strong><br />
          Yes, our services help you achieve a search-engine-optimized website.<br /><br />

          <strong className="text-green-600">Q: Can We Create a Custom Website for You?</strong><br />
          Absolutely! We create unique websites tailored to your requirements using technologies like WordPress, Javascript, and more.
        </p>
      </div>
    )
  },
  {
    id: 3,
    title: "UI/UX Design",
    slug: "ui-ux-design",
    imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051",
    icon: "🎨",
    iconColor: "bg-gradient-to-r from-green-500 to-blue-900",
    description: (
      <div className="space-y-4">
        <p className="text-gray-700">
          <strong className="text-blue-800">Transforming Ideas into Intuitive Experiences</strong><br />
          We create UI/UX designs that make digital interactions effortless and enjoyable. We focus on understanding the end-user to deliver solutions that truly resonate.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Strategic Design Thinking</strong><br />
          Our team applies design thinking to identify problems, generate innovative ideas, and implement solutions that enhance usability, engagement, and satisfaction.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Key Features of Our UI/UX Design:</strong>
        </p>

        <ul className="text-gray-700 list-disc list-inside">
          <li>Interactive and engaging interfaces that guide users naturally</li>
          <li>Rapid prototyping for early testing and feedback</li>
          <li>Consistent design across desktops, tablets, and mobile devices</li>
          <li>Human-centered approach combining creativity and research</li>
          <li>Design solutions that strengthen your brand identity</li>
        </ul>

        <p className="text-gray-700">
          <strong className="text-blue-800">Human-Centered Innovation</strong><br />
          We blend creativity with research, designing solutions that are innovative, practical, and focused on delivering real value to your users.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Why Partner with Us?</strong><br />
          By combining insight, creativity, and technology, we deliver UI/UX solutions that delight users, strengthen your brand, and make digital experiences intuitive and memorable.
        </p>
      </div>
    )
  },
  {
    id: 4,
    title: "Academic Content Writing",
    slug: "academic-content-writing",
    imageUrl: "https://images.unsplash.com/photo-1517842645767-c639042777db",
    icon: "📚",
    iconColor: "bg-gradient-to-r from-green-500 to-blue-900",
    description: (
      <div className="space-y-4">
        <p className="text-gray-700">
          <strong className="text-blue-800">Professional Academic Writing Services</strong><br />
          We provide comprehensive academic content writing solutions designed to meet the highest standards of quality and originality. Our team of expert writers specializes in creating scholarly content that is well-researched, structured, and tailored to your specific academic requirements.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Customized Writing for Every Academic Need</strong><br />
          We understand that each academic task is unique. Whether it’s research papers, essays, case studies, dissertations, or thesis writing, we craft content that aligns perfectly with your objectives. Every piece is written with precision, maintaining clarity and coherence.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Thorough Research and Originality</strong><br />
          Academic integrity is at the core of our services. Our writers conduct extensive research from credible sources to ensure accuracy and depth. Every document is 100% original, plagiarism-free, and references are meticulously cited according to the required formatting style.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Structured and Readable Content</strong><br />
          We prioritize structure and readability. From clear headings and logical flow to concise language, our content is designed to make complex ideas easy to understand while maintaining academic rigor.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Versatile Academic Services</strong>
        </p>

        <ul className="text-gray-700 list-disc list-inside">
          <li>Research papers and scholarly articles</li>
          <li>Thesis and dissertation writing support</li>
          <li>Essay and assignment writing</li>
          <li>Case studies and project reports</li>
          <li>Content editing, proofreading, and formatting</li>
          <li>Literature reviews and annotated bibliographies</li>
        </ul>

        <p className="text-gray-700">
          <strong className="text-blue-800">High Standards and Timely Delivery</strong><br />
          Our commitment to quality ensures that every academic document meets institutional standards. We also respect deadlines, delivering work promptly without compromising on accuracy or depth.
        </p>

        <p className="text-gray-700">
          <strong className="text-blue-800">Why Choose Us for Academic Writing?</strong><br />
          Expertise across multiple disciplines, attention to detail, plagiarism-free content, and a dedication to helping students and researchers succeed. We ensure that every document is a reflection of scholarly excellence.
        </p>
      </div>
    )
  },
  {
    id: 5,
    title: "Digital Marketing",
    slug: "digital-marketing",
    imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    icon: "📈",
    iconColor: "bg-gradient-to-r from-green-500 to-blue-900",
    description: (
      <div className="space-y-4">
        <p className="text-gray-700">
          <strong className="text-green-600">Comprehensive Digital Marketing Solutions</strong><br />
          We deliver full-spectrum digital marketing strategies that elevate your brand, increase engagement, and drive measurable results. Our approach combines creativity, analytics, and technology to help businesses succeed online.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Search Engine Optimization (SEO)</strong><br />
          We optimize your website and content to rank higher in search engine results. From keyword research and on-page SEO to technical SEO and backlink strategies, our goal is to improve visibility, attract organic traffic, and enhance conversions.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Pay-Per-Click Advertising (PPC)</strong><br />
          Drive instant traffic and generate leads with targeted advertising campaigns on Google, Bing, and social media platforms. Our team manages ad creation, bid optimization, and performance tracking to ensure maximum ROI.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Social Media Marketing</strong><br />
          We create engaging campaigns on platforms like Facebook, Instagram, LinkedIn, Twitter, and more. From content creation to community management and paid promotions, our strategies increase brand awareness and foster customer engagement.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Content Marketing</strong><br />
          Quality content is key to attracting and retaining your audience. We develop blogs, articles, infographics, videos, and other multimedia content to establish authority, educate your audience, and drive organic traffic.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Email Marketing</strong><br />
          Build stronger relationships with personalized email campaigns. Our services include designing newsletters, automation sequences, and targeted promotions that boost engagement and customer retention.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Analytics and Reporting</strong><br />
          Data drives our decisions. We track every campaign's performance, analyze metrics, and provide detailed reports that guide optimization. This ensures every marketing dollar is used effectively for measurable results.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Website Conversion Optimization</strong><br />
          A well-optimized website turns visitors into customers. We analyze user behavior, implement A/B testing, and refine site elements to increase conversions and improve overall user experience.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Reputation Management</strong><br />
          Protect and enhance your online presence. We monitor reviews, manage feedback, and create strategies to maintain a positive brand image across digital channels.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Why Choose Us for Digital Marketing?</strong><br />
          Our team combines technical expertise, creative thinking, and data-driven strategies to deliver campaigns that produce real results. We work closely with clients to understand goals, tailor strategies, and continuously optimize for maximum impact.
        </p>

      </div>
    )
  },
  {
    id: 6,
    title: "Mobile App Development",
    slug: "mobile-app-development",
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    icon: "📱",
    iconColor: "bg-gradient-to-r from-green-500 to-blue-900",
    description: (
      <div className="space-y-4">
        <p className="text-gray-700">
          Full-Cycle Mobile App Development<br />
          We deliver end-to-end mobile app development services for Android and iOS platforms. From concept and design to development, testing, and deployment, we create apps that are engaging, intuitive, and high-performing.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Our Mobile App Development Services Include:</strong>
        </p>

        <ul className="text-gray-700 list-disc list-inside">
          <li>Custom mobile app design tailored to your brand identity</li>
          <li>Cross-platform app development for Android and iOS</li>
          <li>Native app development for high performance and responsiveness</li>
          <li>User interface (UI) and user experience (UX) design focused on engagement</li>
          <li>Integration with APIs, third-party tools, and back-end systems</li>
          <li>App testing, debugging, and quality assurance</li>
          <li>App store submission and deployment guidance</li>
          <li>Post-launch maintenance, updates, and optimization</li>
        </ul>

        <p className="text-gray-700">
          <strong className="text-green-600">Why Choose Us for Mobile App Development?</strong><br />
          We combine technical expertise with creative design to deliver apps that not only look great but perform flawlessly. Our team works closely with you to understand your goals and build mobile solutions that meet your users’ needs while driving business growth.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Key Benefits of Our Mobile App Development:</strong>
        </p>

        <ul className="text-gray-700 list-disc list-inside">
          <li>Scalable and adaptable apps that grow with your business</li>
          <li>Enhanced user engagement through intuitive UI/UX</li>
          <li>High performance and optimized load times</li>
          <li>Secure applications with data protection best practices</li>
          <li>Regular updates and continuous support for longevity</li>
          <li>Boosted brand visibility and customer loyalty</li>
        </ul>
      </div>
    )
  },
  {
    id: 7,
    title: "Web Content Writing",
    slug: "web-content-writing",
    imageUrl: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
    icon: "📝",
    iconColor: "bg-gradient-to-r from-green-500 to-blue-900",
    description: (
      <div className="space-y-4">
        <p className="text-gray-700">
          <strong className="text-green-600">Professional Web Content Writing Services</strong><br />
          We provide comprehensive web content writing services tailored to meet the needs of businesses across industries. Our team of expert writers ensures that every piece of content is crafted with precision, creativity, and a focus on delivering results. Whether you are a startup, an established brand, or an e-commerce platform, our content solutions help you connect with your audience effectively.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Customized Content for Your Brand</strong><br />
          Every business has a unique voice, and our writers specialize in reflecting that voice through high-quality content. From homepage and service pages to landing pages and blogs, we create content that is informative, engaging, and tailored to your target audience. Our goal is to help your brand stand out and communicate clearly with your visitors.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">SEO-Focused Writing</strong><br />
          In today’s digital landscape, visibility is key. We integrate SEO best practices into every piece of content we produce to improve your search engine rankings and drive organic traffic. Keyword research, on-page SEO, meta descriptions, and strategic content structuring are all part of our process to ensure your website is both user-friendly and search-engine optimized.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Engaging Blog and Article Writing</strong><br />
          We help businesses establish authority in their niche through engaging blog posts and articles. Our content is well-researched, original, and written to educate, inform, and entertain your readers. Each article is designed to increase engagement, encourage social sharing, and drive traffic back to your website.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Conversion-Oriented Landing Pages</strong><br />
          Effective landing pages are essential for lead generation and conversions. We craft content that is persuasive, clear, and designed to guide visitors toward taking action, whether it’s signing up for a newsletter, making a purchase, or contacting your team.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">E-Commerce and Product Descriptions</strong><br />
          For e-commerce businesses, product descriptions can make or break a sale. We create compelling, informative, and persuasive product descriptions that highlight benefits, features, and unique selling points, helping you convert visitors into loyal customers.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Website Audits and Content Improvement</strong><br />
          If your website already has content, we can review and improve it to make it more effective. Our team conducts content audits to identify gaps, optimize structure, improve readability, and ensure SEO compliance. This process strengthens your website’s impact and enhances user experience.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Why Choose Us for Web Content?</strong><br />
          We combine creativity, research, and strategy to deliver content that drives real results. Our focus is on clarity, engagement, and conversion. With our services, your website content will not only inform and engage visitors but also build credibility, strengthen your brand, and support your business growth.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Continuous Support and Updates</strong><br />
          We believe that great content is dynamic. We offer ongoing support to update and refresh your website content, keeping it relevant, engaging, and aligned with your evolving business goals. This ensures your online presence remains strong and effective over time.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Achieve Your Business Goals</strong><br />
          Our web content writing services are designed to help businesses achieve measurable results. From attracting and engaging your audience to generating leads and improving conversions, we provide comprehensive solutions that elevate your online presence and drive growth.
        </p>
      </div>
    )
  },
  {
    id: 8,
    title: "On Job Training",
    slug: "on-job-training",
    imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978",
    icon: "🏋️‍♂️",
    iconColor: "bg-gradient-to-r from-green-500 to-blue-900",
    description: (
      <div className="space-y-4">
        <p className="text-gray-700">
          <strong className="text-green-600">Practical Industry-Oriented Training</strong><br />
          The On-the-Job Training Program provides trainees with real-world exposure to industry practices. Participants work alongside professionals, gaining hands-on experience that bridges academic knowledge and practical skills.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Skill Enhancement and Professional Development</strong><br />
          Trainees develop essential technical and soft skills, including problem-solving, communication, teamwork, and project management. This ensures they are well-prepared to meet workplace expectations and challenges.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Structured Learning Modules</strong><br />
          Our program is designed with structured modules that cover key industry domains. Participants rotate through various departments, gaining exposure to multiple functions and understanding end-to-end processes.
        </p>

        <ul className="text-gray-700 list-disc list-inside">
          <li>Hands-on training with live projects</li>
          <li>Mentorship from industry experts</li>
          <li>Exposure to modern tools, software, and technologies</li>
          <li>Evaluation and feedback to track progress</li>
          <li>Professional etiquette and workplace readiness</li>
        </ul>

        <p className="text-gray-700">
          <strong className="text-green-600">Why Choose Our Company for On-Job Training?</strong><br />
          Our company is committed to bridging the gap between theory and practice. We offer personalized mentorship, access to cutting-edge tools, and a structured learning environment that prepares trainees for real-world challenges. By choosing us, trainees gain practical skills, professional confidence, and a competitive advantage in their careers.
        </p>
      </div>
    )
  },
  {
    id: 9,
    title: "E-commerce Website Services",
    slug: "ecommerce-website-services",
    imageUrl: "https://images.unsplash.com/photo-1521791136064-7986c2920216",
    icon: "🛒",
    iconColor: "bg-gradient-to-r from-green-500 to-blue-900",
    description: (
      <div className="space-y-4">
        <p className="text-gray-700">
          <strong className="text-green-600">Comprehensive E-commerce Solutions</strong><br />
          We develop and enhance e-commerce websites to help businesses thrive in the digital marketplace. Our services cover end-to-end solutions, from design and development to maintenance, ensuring a seamless shopping experience for customers.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Custom Design and User Experience</strong><br />
          We craft responsive, visually appealing designs optimized for desktops, tablets, and mobile devices. The user experience is intuitive, guiding customers naturally through product discovery, selection, and checkout.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Secure and Scalable Development</strong><br />
          Our e-commerce platforms are built with robust security protocols, ensuring safe transactions and data protection. Scalable architecture allows your online store to grow effortlessly as business demands increase.
        </p>

        <ul className="text-gray-700 list-disc list-inside">
          <li>Custom shopping cart and checkout integration</li>
          <li>Payment gateway setup and optimization</li>
          <li>Product catalog management and inventory tracking</li>
          <li>SEO-friendly design for higher search visibility</li>
          <li>Integration with third-party tools and marketing platforms</li>
          <li>Ongoing maintenance, updates, and technical support</li>
        </ul>

        <p className="text-gray-700">
          <strong className="text-green-600">Digital Marketing and Conversion Optimization</strong><br />
          Beyond development, we optimize your e-commerce website for conversions. This includes analytics tracking, A/B testing, and performance optimization to ensure maximum customer engagement and sales.
        </p>

        <p className="text-gray-700">
          <strong className="text-green-600">Why Choose Our Company for E-commerce Services?</strong><br />
          Our company combines technical expertise, creative design, and strategic insights to deliver e-commerce solutions that drive measurable results. We focus on user-centric design, seamless functionality, and long-term growth. Choosing us means your business gets a reliable partner that enhances online presence, improves customer experience, and maximizes ROI.
        </p>
      </div>
    )
  }
];

function ServicesPage() {
  const navigate = useNavigate();
  const { slug } = useParams();

  const [selected, setSelected] = useState(cards[0]);
  const contentRef = useRef(null);
  const [scrollDirection, setScrollDirection] = useState("down");
  const [isScrollable, setIsScrollable] = useState(false);

  // ✅ Update selected when slug changes
  useEffect(() => {
    if (slug) {
      const found = cards.find((c) => c.slug === slug);
      if (found) {
        setSelected(found);
      }
    }
  }, [slug]);

  // ✅ Check if content is scrollable
  useEffect(() => {
    const checkScrollability = () => {
      if (!contentRef.current) return;
      const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
      setIsScrollable(scrollHeight > clientHeight + 5);
      if (scrollTop + clientHeight >= scrollHeight - 5) {
        setScrollDirection("up");
      } else if (scrollTop <= 0) {
        setScrollDirection("down");
      }
    };
    checkScrollability();
    const ref = contentRef.current;
    if (ref) {
      ref.addEventListener("scroll", checkScrollability);
    }
    return () => {
      if (ref) {
        ref.removeEventListener("scroll", checkScrollability);
      }
    };
  }, [selected]);

  const handleScroll = () => {
    if (!contentRef.current) return;
    contentRef.current.scrollBy({
      top: scrollDirection === "down" ? 150 : -150,
      behavior: "smooth",
    });
  };

  // ✅ Navigate with card.slug
  const handleCardClick = (card) => {
    setSelected(card);
    navigate(`/services/${card.slug}`);
  };

  return (
<div className="flex flex-col min-h-screen bg-gray-50 ">
  {/* Top Selected Card */}
  {selected && (
    <div className="relative mx-4 bg-white border border-gray-200 shadow-xl mt-14 rounded-xl md:mx-0">
      <div
        className="relative grid max-w-6xl gap-10 px-5 py-4 mx-auto 
        grid-cols-1 md:grid-cols-[1fr_1.5fr]"
      >
        {/* Left Image */}
        <div className="h-[220px] sm:h-[260px] md:h-[300px] lg:h-[300px]">
          <div className="relative w-full h-full transition-transform duration-700 transform hover:scale-105">
            <div className="relative w-full h-full mt-2 overflow-hidden shadow-2xl md:mt-16 rounded-2xl">
              <img
                src={selected.imageUrl}
                alt={selected.title}
                className="object-cover w-full h-full transition-transform duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10"></div>

              {/* Floating circles */}
              <div className="absolute bottom-0 rounded-full w-28 h-28 md:w-40 md:h-40 right-4 md:right-10 top-20 md:top-32 bg-blue-900/40 animate-bounce-slow"></div>
              <div className="absolute w-16 h-16 rounded-full md:w-24 md:h-24 top-40 md:top-56 -right-1 bg-green-500/50 animate-bounce-slow"></div>
            </div>

            <div className="absolute px-3 py-1 text-sm font-bold tracking-wider bg-green-700 rounded-full shadow-lg text-green-50 top-4 left-4">
              {selected.slug.replace(/-/g, " ").toUpperCase()}
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col h-[450px]">
       <h2 className="mb-4 text-3xl font-extrabold tracking-wide text-blue-900 ">
  {selected.title}
</h2>


          <div
            ref={contentRef}
            className="flex-1 pr-2 space-y-20 overflow-y-auto text-justify text-gray-700 scrollbar-hide"
          >
            <p className="text-lg leading-relaxed">{selected.description}</p>
          </div>

          {isScrollable && (
            <div className="flex justify-center gap-3 mt-4">
              <button
                onClick={handleScroll}
                className={`p-3 text-white rounded-full shadow-lg ${
                  scrollDirection === "down"
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-blue-900 hover:bg-blue-800"
                }`}
              >
                {scrollDirection === "down" ? "↓" : "↑"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )}

      {/* Cards List */}
      <div className="p-8 mt-auto">
        <div className="max-w-6xl mx-auto overflow-x-auto scrollbar-hide">
          <div className="flex gap-6 pb-4">
            {cards
              .filter((card) => card.id !== selected.id)
              .map((card) => (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(card)}
                  className="flex-shrink-0 w-72 rounded-2xl overflow-hidden transition-all duration-400 transform hover:-translate-y-2 hover:scale-[1.05] bg-transparent relative"
                >
                  {/* Top Icon Circle with Emoji */}
                  <div className={`absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full shadow-md flex items-center justify-center z-10 ${card.iconColor} text-white text-xl`}>
                    {card.icon}
                  </div>

                  {/* Image Container */}
                  <div className="relative w-full mt-6 overflow-hidden h-44 rounded-2xl">
                    <img
                      src={card.imageUrl}
                      alt={card.title}
                      className="object-cover w-full h-full transition-transform duration-500 hover:scale-110 opacity-80"
                    />
                    {/* Overlay for transparency + gradient */}
                    <div className="absolute inset-0 transition-opacity duration-600 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-2xl hover:opacity-20"></div>

                    {/* Card Title */}
                    <div className="absolute bottom-0 left-0 w-full p-4">
                      <h4 className="mb-12 text-xl font-bold tracking-wide text-white drop-shadow-md">
                        {card.title}
                      </h4>
                    </div>
                  </div>
                </button>
              ))}
          </div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default ServicesPage;
