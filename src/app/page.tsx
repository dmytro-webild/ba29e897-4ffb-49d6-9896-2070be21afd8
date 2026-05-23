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
          name: "ホーム",          id: "hero"},
        {
          name: "会社概要",          id: "about"},
        {
          name: "サービス",          id: "features"},
        {
          name: "お問い合わせ",          id: "contact"},
      ]}
      brandName="NEKOGET Inc."
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "sparkles-gradient"}}
      title="世界に繁栄をもたらす"
      description="NEKOGET Inc.は、革新的なフィンテック、エンターテインメント、デジタルソリューションを通じて、グローバルビジネスを支援します。信頼と世界的な視点で未来を切り拓きます。"
      kpis={[
        {
          value: "2005",          label: "設立年"},
        {
          value: "100+",          label: "プロジェクト"},
        {
          value: "グローバル",          label: "展開"},
      ]}
      enableKpiAnimation={true}
      imageSrc="http://img.b2bpic.net/free-photo/3d-modern-particle-background-with-flowing-cyber-dots_1048-12265.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/3d-technology-digital-wave-particle-background_1048-12583.jpg",          alt: "3D technology digital wave particle background"},
        {
          src: "http://img.b2bpic.net/free-photo/3d-network-particle-flow-background_1048-12212.jpg",          alt: "3D network particle flow background"},
        {
          src: "http://img.b2bpic.net/free-photo/3d-abstract-network-communications-background-with-plexus-design_1048-18865.jpg",          alt: "3D abstract network communications background with plexus design"},
        {
          src: "http://img.b2bpic.net/free-photo/abstract-blue-particle-burst-background_1017-3286.jpg",          alt: "Abstract blue particle burst background"},
        {
          src: "http://img.b2bpic.net/free-photo/corporate-building-with-empty-room_23-2148727503.jpg",          alt: "Corporate building with empty room"},
      ]}
      marqueeItems={[
        {
          type: "text",          text: "グローバルイノベーション"},
        {
          type: "text",          text: "フィンテックの卓越性"},
        {
          type: "text",          text: "デジタル変革"},
        {
          type: "text",          text: "企業の成長"},
        {
          type: "text",          text: "未来への備え"},
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="ビジョンとミッション"
      description={[
        "私たちは、招き猫のように、関わるすべての人や企業に幸運をもたらす象徴となることを目指しています。",        "エンターテインメント、金融テクノロジー、国際的なビジネス成長へのコミットメントを通じて、より豊かで繋がりのあるグローバル社会の創造に貢献します。"]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      features={[
        {
          title: "フィンテックサービス",          description: "現代の取引を加速させる最先端の金融プラットフォームとシステム。",          imageSrc: "http://img.b2bpic.net/free-vector/technology-logo-collection_23-2148147416.jpg"},
        {
          title: "決済システム",          description: "多様なデジタル市場に対応する、安全でシームレスなグローバル決済インフラ。",          imageSrc: "http://img.b2bpic.net/free-photo/cyber-security-concept-digital-art_23-2151637777.jpg"},
        {
          title: "エンターテインメント＆ゲーム",          description: "世界中の人々に向けた、魅力的で高品質なデジタルエンターテインメントとゲーム体験。",          imageSrc: "http://img.b2bpic.net/free-photo/red-blue-3d-glasses-reflective-background_23-2148188144.jpg"},
      ]}
      title="包括的なビジネスソリューション"
      description="デジタルおよび金融領域全体でイノベーションを推進します。"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",          value: "99%",          title: "稼働率",          description: "コアとなるフィンテック製品の信頼性の高いシステム可用性。",          imageSrc: "http://img.b2bpic.net/free-photo/application-software-icons_1134-45.jpg"},
        {
          id: "m2",          value: "24/7",          title: "サポート",          description: "パートナーのための常に稼働するグローバル運用サポート。",          imageSrc: "http://img.b2bpic.net/free-photo/top-view-career-guidance-items-designers_23-2149443503.jpg"},
        {
          id: "m3",          value: "15+",          title: "国々",          description: "大陸を越えて広がる私たちのオペレーショナル・フットプリント。",          imageSrc: "http://img.b2bpic.net/free-photo/3d-travel-icon-with-airplane_23-2151037407.jpg"},
      ]}
      title="企業の社会的インパクト"
      description="測定可能な成長と信頼を提供します。"
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="split"
      useInvertedBackground={true}
      names={[
        "Fintech Global",        "Tech Innovators",        "Global Commerce",        "Gaming Media",        "Payment Solutions",        "Corporate Fortune",        "App Dynamics"]}
      title="グローバル・エコシステム"
      description="世界中の業界リーダーと協力しています。"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="インサイトと最新情報"
      description="業界の最新視点をご確認ください。"
      blogs={[
        {
          id: "b1",          category: "フィンテック",          title: "グローバル決済の未来",          excerpt: "NEKOGETがいかに次世代の金融システムを形作っているか。",          imageSrc: "http://img.b2bpic.net/free-photo/empty-business-card-with-modern-stationery-items_23-2148500521.jpg",          authorName: "Admin",          authorAvatar: "http://img.b2bpic.net/free-photo/happy-beautiful-female-uses-smart-phone-tablet-being-always-touch_273609-8167.jpg",          date: "2024年10月"},
        {
          id: "b2",          category: "テクノロジー",          title: "2025年のデジタル変革",          excerpt: "シームレスな企業のデジタル移行に向けた戦略。",          imageSrc: "http://img.b2bpic.net/free-photo/user-profile-icon-left-side_187299-44963.jpg",          authorName: "Admin",          authorAvatar: "http://img.b2bpic.net/free-vector/20-saint-patrick-line-icon-pack-like-patrick-gold-shamrock-fortune-horseshoe_1142-15557.jpg",          date: "2024年9月"},
        {
          id: "b3",          category: "グローバル",          title: "新規市場への拡大",          excerpt: "国際ビジネス拡大における課題の克服。",          imageSrc: "http://img.b2bpic.net/free-photo/chinese-new-year-with-ox-concept_23-2148761136.jpg",          authorName: "Admin",          authorAvatar: "http://img.b2bpic.net/free-vector/20-arcade-line-icon-pack-like-play-games-games-competition-game_1142-24129.jpg",          date: "2024年8月"},
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",          title: "どのような業種に対応していますか？",          content: "主にフィンテック、エンターテインメント、越境ビジネスソリューションに注力しています。"},
        {
          id: "f2",          title: "国際展開のサポートは可能ですか？",          content: "はい、私たちの専門分野はグローバルなビジネス拡大と市場統合です。"},
        {
          id: "f3",          title: "チームへの連絡方法は？",          content: "オフィスへの直接のお問い合わせについては、お問い合わせセクションをご覧ください。"},
      ]}
      title="よくある質問"
      description="ビジネスに関する一般的な疑問にお答えします。"
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars"}}
      tag="お問い合わせ"
      title="NEKOGETへのお問い合わせ"
      description="コラボレーションをご希望の方、またはビジネスに関するお問い合わせがございましたら、お気軽にご連絡ください。"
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
          title: "企業情報",          items: [
            {
              label: "会社概要",              href: "#about"},
            {
              label: "ニュース",              href: "#blog"},
          ],
        },
        {
          title: "事業内容",          items: [
            {
              label: "フィンテック",              href: "#features"},
            {
              label: "お問い合わせ",              href: "#contact"},
          ],
        },
        {
          title: "法的情報",          items: [
            {
              label: "プライバシーポリシー",              href: "#"},
            {
              label: "利用規約",              href: "#"},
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
