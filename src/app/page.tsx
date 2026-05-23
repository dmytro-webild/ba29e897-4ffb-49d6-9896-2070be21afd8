"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="noise"
        cardStyle="gradient-radial"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="NEKOGET Inc."
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "sparkles-gradient",
      }}
      title="Bringing prosperity to the world"
      description="NEKOGET Inc. empowers global businesses through innovative fintech, entertainment, and digital solutions. Bridging gaps with trust and global perspective."
      kpis={[
        {
          value: "2005",
          label: "Est. Year",
        },
        {
          value: "100+",
          label: "Projects",
        },
        {
          value: "Global",
          label: "Reach",
        },
      ]}
      enableKpiAnimation={true}
      imageSrc="http://img.b2bpic.net/free-photo/3d-modern-particle-background-with-flowing-cyber-dots_1048-12265.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/3d-technology-digital-wave-particle-background_1048-12583.jpg",
          alt: "3D technology digital wave particle background",
        },
        {
          src: "http://img.b2bpic.net/free-photo/3d-network-particle-flow-background_1048-12212.jpg",
          alt: "3D network particle flow background",
        },
        {
          src: "http://img.b2bpic.net/free-photo/3d-abstract-network-communications-background-with-plexus-design_1048-18865.jpg",
          alt: "3D abstract network communications background with plexus design",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-blue-particle-burst-background_1017-3286.jpg",
          alt: "Abstract blue particle burst background",
        },
        {
          src: "http://img.b2bpic.net/free-photo/corporate-building-with-empty-room_23-2148727503.jpg",
          alt: "Corporate building with empty room",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Global Innovation",
        },
        {
          type: "text",
          text: "Fintech Excellence",
        },
        {
          type: "text",
          text: "Digital Transformation",
        },
        {
          type: "text",
          text: "Enterprise Growth",
        },
        {
          type: "text",
          text: "Future Ready",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Our Vision & Mission"
      description={[
        "We aim to be a symbol of good fortune for all companies and individuals we engage with, much like the iconic Beckoning Cat.",
        "Through our commitment to entertainment, financial technology, and international business growth, we strive to create a more prosperous and connected global society.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      features={[
        {
          title: "Fintech Services",
          description: "Cutting-edge financial platforms and systems to power modern transactions.",
          imageSrc: "http://img.b2bpic.net/free-vector/technology-logo-collection_23-2148147416.jpg",
        },
        {
          title: "Payment Systems",
          description: "Secure, seamless global payment infrastructure for diverse digital markets.",
          imageSrc: "http://img.b2bpic.net/free-photo/cyber-security-concept-digital-art_23-2151637777.jpg",
        },
        {
          title: "Entertainment & Games",
          description: "Engaging, high-quality digital entertainment and gaming experiences for a global audience.",
          imageSrc: "http://img.b2bpic.net/free-photo/red-blue-3d-glasses-reflective-background_23-2148188144.jpg",
        },
      ]}
      title="Comprehensive Business Solutions"
      description="Driving innovation across multiple digital and financial landscapes."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "99%",
          title: "Uptime",
          description: "Reliable system availability for our core fintech products.",
          imageSrc: "http://img.b2bpic.net/free-photo/application-software-icons_1134-45.jpg",
        },
        {
          id: "m2",
          value: "24/7",
          title: "Support",
          description: "Always-on global operational support for our partners.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-career-guidance-items-designers_23-2149443503.jpg",
        },
        {
          id: "m3",
          value: "15+",
          title: "Countries",
          description: "Expanding our operational footprint across continents.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-travel-icon-with-airplane_23-2151037407.jpg",
        },
      ]}
      title="Corporate Impact"
      description="Delivering measurable growth and reliability."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="split"
      useInvertedBackground={true}
      names={[
        "Fintech Global",
        "Tech Innovators",
        "Global Commerce",
        "Gaming Media",
        "Payment Solutions",
        "Corporate Fortune",
        "App Dynamics",
      ]}
      title="Our Global Ecosystem"
      description="Collaborating with industry leaders worldwide."
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Insights & News"
      description="Stay updated with our latest industry perspectives."
      blogs={[
        {
          id: "b1",
          category: "Fintech",
          title: "The Future of Global Payments",
          excerpt: "How NEKOGET is shaping the next generation of financial systems.",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-business-card-with-modern-stationery-items_23-2148500521.jpg",
          authorName: "Admin",
          authorAvatar: "http://img.b2bpic.net/free-photo/happy-beautiful-female-uses-smart-phone-tablet-being-always-touch_273609-8167.jpg",
          date: "Oct 2024",
        },
        {
          id: "b2",
          category: "Tech",
          title: "Digital Transformation in 2025",
          excerpt: "Strategies for seamless corporate digital transitions.",
          imageSrc: "http://img.b2bpic.net/free-photo/user-profile-icon-left-side_187299-44963.jpg",
          authorName: "Admin",
          authorAvatar: "http://img.b2bpic.net/free-vector/20-saint-patrick-line-icon-pack-like-patrick-gold-shamrock-fortune-horseshoe_1142-15557.jpg",
          date: "Sept 2024",
        },
        {
          id: "b3",
          category: "Global",
          title: "Expanding into New Markets",
          excerpt: "Overcoming challenges in international business expansion.",
          imageSrc: "http://img.b2bpic.net/free-photo/chinese-new-year-with-ox-concept_23-2148761136.jpg",
          authorName: "Admin",
          authorAvatar: "http://img.b2bpic.net/free-vector/20-arcade-line-icon-pack-like-play-games-games-competition-game_1142-24129.jpg",
          date: "Aug 2024",
        },
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "What industries do you serve?",
          content: "We primarily focus on fintech, entertainment, and cross-border business solutions.",
        },
        {
          id: "f2",
          title: "Can you handle international expansion?",
          content: "Yes, our core expertise lies in global business expansion and market integration.",
        },
        {
          id: "f3",
          title: "How do I contact the team?",
          content: "Please visit our contact section for direct inquiries to our office.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Get answers to common inquiries about our business."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Contact Us"
      title="Get in touch with NEKOGET"
      description="Interested in collaborating or have a business inquiry? Our team is ready to assist you."
      imageSrc="http://img.b2bpic.net/free-photo/interior-designer-working-out-office_52683-112924.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/side-view-woman-creating-vision-board_23-2150061895.jpg"
      logoText="NEKOGET Inc."
      columns={[
        {
          title: "Corporate",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Insights",
              href: "#blog",
            },
          ],
        },
        {
          title: "Business",
          items: [
            {
              label: "Fintech",
              href: "#features",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2025 NEKOGET Inc. All Rights Reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
