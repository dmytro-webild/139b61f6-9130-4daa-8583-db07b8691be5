"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="compact"
        sizing="mediumSizeLargeTitles"
        background="noise"
        cardStyle="outline"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="EditPro"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Turn Your Vision into Cinema"
      description="Professional high-end video editing and color grading services to elevate your brand content to cinematic quality."
      buttons={[
        {
          text: "Start Project",
          href: "#contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BVji4Y5UGMDuwL1xXut3DCDXaB/a-high-quality-professional-video-editin-1774581297309-9fd123cc.png"
      imageAlt="A high-quality professional video editing workstation with multiple monitors and cinematic lighting."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Color Grading",
          description: "Professional color correction to give your video the perfect cinematic look.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BVji4Y5UGMDuwL1xXut3DCDXaB/a-conceptual-image-showing-professional--1774581297619-632966ea.png",
          buttonIcon: "Zap",
        },
        {
          title: "Motion Graphics",
          description: "Engaging animations and visual effects that bring your storytelling to life.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BVji4Y5UGMDuwL1xXut3DCDXaB/motion-graphics-and-visual-effects-works-1774581297876-9e4ccde9.png",
          buttonIcon: "Zap",
        },
        {
          title: "Sound Design",
          description: "Crisp audio mixing and sound design for immersive viewing experiences.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BVji4Y5UGMDuwL1xXut3DCDXaB/professional-sound-design-and-audio-mixi-1774581297838-18c79621.png",
          buttonIcon: "Zap",
        },
      ]}
      title="Creative Editing Solutions"
      description="Comprehensive post-production services tailored to your specific creative needs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          role: "Marketing Director",
          testimonial: "EditPro took our brand films to a whole new level of professional quality. Highly recommended!",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BVji4Y5UGMDuwL1xXut3DCDXaB/a-clean-modern-office-background-blurred-1774581296740-2299eac7.png",
        },
        {
          id: "2",
          name: "James Chen",
          role: "Creative Lead",
          testimonial: "Exceptional attention to detail in every frame. Their color grading is absolute perfection.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BVji4Y5UGMDuwL1xXut3DCDXaB/high-quality-artistic-film-grain-texture-1774581296959-7eae4dec.png",
        },
        {
          id: "3",
          name: "Emily Rivera",
          role: "Founder",
          testimonial: "Fast turnaround, high-quality results, and seamless communication throughout the process.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BVji4Y5UGMDuwL1xXut3DCDXaB/a-sleek-studio-control-room-with-glowing-1774581297822-4943f6d9.png",
        },
        {
          id: "4",
          name: "David Smith",
          role: "Producer",
          testimonial: "The best post-production partner for our complex motion graphic needs. Truly gifted editors.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BVji4Y5UGMDuwL1xXut3DCDXaB/a-high-tech-digital-editing-monitor-glow-1774581296879-1e34cb79.png",
        },
      ]}
      title="Client Success Stories"
      description="See what brands are saying about our professional video editing studio."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Essential",
          price: "$499",
          subtitle: "Great for social media content",
          features: [
            "Basic trimming",
            "Color correction",
            "Sound balancing",
          ],
          buttons: [
            {
              text: "Get Started",
              href: "#contact",
            },
          ],
        },
        {
          id: "pro",
          badge: "Professional",
          price: "$1,299",
          subtitle: "Perfect for branded commercials",
          features: [
            "Advanced grading",
            "Custom motion graphics",
            "Sound design",
            "Multiple revisions",
          ],
          buttons: [
            {
              text: "Get Started",
              href: "#contact",
            },
          ],
        },
        {
          id: "enterprise",
          badge: "Custom",
          price: "Custom",
          subtitle: "For large-scale film projects",
          features: [
            "Full post-production pipeline",
            "High-priority support",
            "Collaborative workflow",
          ],
          buttons: [
            {
              text: "Inquire",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Flexible Editing Packages"
      description="Transparent pricing for high-quality production tailored to project size."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Start Your Project"
      description="Send us your project details, and let's create something extraordinary together."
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
      ]}
      textarea={{
        name: "details",
        placeholder: "Tell us about your project...",
        rows: 4,
        required: true,
      }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BVji4Y5UGMDuwL1xXut3DCDXaB/an-elegant-modern-contact-form-backgroun-1774581297062-8d51fea2.png"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BVji4Y5UGMDuwL1xXut3DCDXaB/a-dark-cinematic-film-roll-background-wi-1774581299019-4bedd5ad.png"
      columns={[
        {
          title: "Studio",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Portfolio",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="EditPro"
      copyrightText="© 2025 | EditPro Studio"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
