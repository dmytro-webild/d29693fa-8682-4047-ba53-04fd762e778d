"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="mediumLargeSizeMediumTitles"
        background="aurora"
        cardStyle="gradient-radial"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Process",
          id: "process",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="MIYZEN"
    />
  </div>

  <div id="home" data-section="home">
      <HeroCentered
      background={{
        variant: "sparkles-gradient",
      }}
      title="Specialist in PUF Panel & Prefabricated Structure Installation"
      description="Professional installation services for warehouses, factories, cold storage, and industrial projects."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/chisinau-arena-sunset-moldova_1268-16015.jpg",
          alt: "Installation",
        },
        {
          src: "http://img.b2bpic.net/free-photo/chisinau-arena-sunset-moldova_1268-16015.jpg",
          alt: "Prefabrication",
        },
        {
          src: "http://img.b2bpic.net/free-photo/chisinau-arena-sunset-moldova_1268-16015.jpg",
          alt: "Industrial",
        },
        {
          src: "http://img.b2bpic.net/free-photo/chisinau-arena-sunset-moldova_1268-16015.jpg",
          alt: "Storage",
        },
        {
          src: "http://img.b2bpic.net/free-photo/chisinau-arena-sunset-moldova_1268-16015.jpg",
          alt: "Quality",
        },
      ]}
      buttons={[
        {
          text: "Start Your Project",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text",
          text: "Thermal Efficiency",
        },
        {
          type: "text",
          text: "Rapid Construction",
        },
        {
          type: "text",
          text: "High Durability",
        },
        {
          type: "text",
          text: "ISO Certified",
        },
        {
          type: "text",
          text: "Precision Engineering",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "PUF Roof Panels",
          description: "Expert sealing and finishing for durable roofing.",
          imageSrc: "http://img.b2bpic.net/free-photo/concrete-building_1127-2031.jpg",
        },
        {
          id: "f2",
          title: "PUF Wall Panels",
          description: "Thermal insulation for structural integrity.",
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-modern-architectonical-structure-design_122409-28.jpg",
        },
        {
          id: "f3",
          title: "Cold Room Solutions",
          description: "Complete temperature-controlled storage.",
          imageSrc: "http://img.b2bpic.net/free-photo/plant-picture-clean-room-equipment-stainless-steel-machines_645730-584.jpg",
        },
      ]}
      title="Our Services"
      description="Expert solutions for all your industrial structural needs."
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Why Choose MIYZEN?",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/city-background-panoramic-view_23-2148892924.jpg",
          alt: "About MIYZEN",
        },
      ]}
    />
  </div>

  <div id="stats" data-section="stats">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Performance"
      tag="Proven Success"
      metrics={[
        {
          id: "m1",
          value: "100+",
          description: "Projects Completed",
        },
        {
          id: "m2",
          value: "50+",
          description: "Happy Clients",
        },
        {
          id: "m3",
          value: "98%",
          description: "On-Time Delivery",
        },
        {
          id: "m4",
          value: "5",
          description: "Years Experience",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Contact Us"
      description="Ready to start your project? Get competitive pricing and professional installation."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone",
        },
      ]}
      textarea={{
        name: "details",
        placeholder: "Project Details...",
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/city-background-panoramic-view_23-2148892924.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "PUF Installation",
              href: "#services",
            },
            {
              label: "Cold Storage",
              href: "#services",
            },
          ],
        },
      ]}
      copyrightText="© 2024 MIYZEN. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
