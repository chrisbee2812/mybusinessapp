import type { Service, TeamMember, Testimonial, BlogPost } from './types';
import { Briefcase, BarChart, Megaphone, Users, Bot, HardHat } from 'lucide-react';

export const SERVICES: Service[] = [
  {
    id: '1',
    slug: 'business-consulting',
    title: 'Business Consulting',
    shortDescription: 'Strategic guidance to optimize your business operations and drive growth.',
    longDescription: 'Our Business Consulting service provides comprehensive strategic analysis and actionable insights to help you navigate complex market challenges. We work closely with your team to identify opportunities, streamline processes, and implement solutions that foster sustainable growth and improve your bottom line.',
    price: 'Starting at $2,000/month',
    icon: Briefcase,
    imageId: 'service-consulting',
  },
  {
    id: '2',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortDescription: 'Boost your online presence with our data-driven marketing strategies.',
    longDescription: 'Our Digital Marketing services are designed to enhance your brand visibility and engagement across all digital channels. From SEO and content marketing to social media and PPC campaigns, we create tailored strategies that attract your target audience, generate leads, and deliver measurable results.',
    price: 'Starting at $1,500/month',
    icon: Megaphone,
    imageId: 'service-marketing',
  },
  {
    id: '3',
    slug: 'financial-advisory',
    title: 'Financial Advisory',
    shortDescription: 'Expert financial planning and advisory to secure your company’s future.',
    longDescription: 'Secure your company\'s financial future with our expert advisory services. We offer in-depth financial analysis, investment strategies, risk management, and capital planning to ensure your business remains financially healthy and prepared for future opportunities.',
    price: 'Starting at $2,500/month',
    icon: BarChart,
    imageId: 'service-finance',
  },
  {
    id: '4',
    slug: 'it-solutions',
    title: 'IT Solutions',
    shortDescription: 'Modern IT infrastructure and support to keep your business running smoothly.',
    longDescription: 'Our IT Solutions provide robust and scalable technology infrastructure. We offer everything from cloud services and cybersecurity to network management and 24/7 technical support, ensuring your operations are efficient, secure, and resilient.',
    price: 'Custom Pricing',
    icon: Bot,
    imageId: 'service-it',
  },
  {
    id: '5',
    slug: 'human-resources',
    title: 'Human Resources',
    shortDescription: 'Comprehensive HR services to build and manage a productive team.',
    longDescription: 'Attract, retain, and manage top talent with our Human Resources services. We handle everything from recruitment and onboarding to payroll, compliance, and employee relations, allowing you to focus on building a strong company culture.',
    price: 'Starting at $1,800/month',
    icon: Users,
    imageId: 'service-hr',
  },
  {
    id: '6',
    slug: 'supply-chain-logistics',
    title: 'Supply Chain & Logistics',
    shortDescription: 'Optimize your supply chain for efficiency and cost-effectiveness.',
    longDescription: 'Streamline your operations from procurement to delivery with our Supply Chain & Logistics services. We analyze and optimize your entire supply chain, improving efficiency, reducing costs, and ensuring your products reach your customers on time.',
    price: 'Custom Pricing',
    icon: HardHat,
    imageId: 'service-logistics',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Jane Doe',
    role: 'Founder & CEO',
    bio: 'With over 20 years of experience in the industry, Jane leads Service Hub with a passion for innovation and client success.',
    imageId: 'team-jane-doe',
  },
  {
    id: '2',
    name: 'John Smith',
    role: 'Head of Marketing',
    bio: 'John is a digital marketing guru who specializes in creating data-driven strategies that deliver exceptional results.',
    imageId: 'team-john-smith',
  },
  {
    id: '3',
    name: 'Emily Jones',
    role: 'Lead Financial Advisor',
    bio: 'Emily\'s expertise in financial planning helps our clients achieve long-term stability and growth.',
    imageId: 'team-emily-jones',
  },
  {
    id: '4',
    name: 'Michael Brown',
    role: 'Director of IT Services',
    bio: 'Michael ensures our clients have robust and secure IT systems to support their business operations.',
    imageId: 'team-michael-brown',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'Service Hub transformed our business. Their strategic insights and dedicated support were invaluable to our growth.',
    author: 'Sarah Lee',
    company: 'CEO, Innovate Inc.',
    imageId: 'testimonial-1',
  },
  {
    id: '2',
    quote: 'The digital marketing team at Service Hub is second to none. Our online presence has never been stronger.',
    author: 'David Chen',
    company: 'Founder, TechGadgets',
    imageId: 'testimonial-2',
  },
  {
    id: '3',
    quote: 'Working with Service Hub gave us the financial clarity we needed to scale our operations. Highly recommended!',
    author: 'Maria Rodriguez',
    company: 'CFO, BuildRight Corp.',
    imageId: 'testimonial-3',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: '5-strategies-for-sustainable-business-growth',
    title: '5 Strategies for Sustainable Business Growth',
    author: 'Jane Doe',
    date: '2024-07-15',
    summary: 'Discover five proven strategies to ensure your business not only grows but thrives sustainably in the long run.',
    content: 'In today\'s fast-paced business world, growth is essential, but sustainable growth is the key to long-term success. This article explores five key strategies: 1. Customer-Centric Approach: Focus on your customers\' needs and feedback. 2. Strategic Partnerships: Collaborate with other businesses to expand your reach. 3. Innovation and Adaptation: Continuously improve your products and services. 4. Financial Discipline: Maintain a healthy cash flow and manage expenses wisely. 5. Employee Development: Invest in your team to foster loyalty and productivity. By implementing these strategies, you can build a resilient business prepared for the future.',
    imageId: 'blog-post-1',
  },
  {
    id: '2',
    slug: 'the-future-of-digital-marketing-trends-to-watch',
    title: 'The Future of Digital Marketing: Trends to Watch',
    author: 'John Smith',
    date: '2024-07-10',
    summary: 'Stay ahead of the curve by understanding the latest trends in digital marketing, from AI to hyper-personalization.',
    content: 'The digital marketing landscape is constantly evolving. Staying informed about emerging trends is crucial for maintaining a competitive edge. This post delves into key trends shaping the future: 1. Artificial Intelligence: AI-powered tools are revolutionizing analytics, content creation, and ad targeting. 2. Video Marketing: Short-form video content continues to dominate social media platforms. 3. Privacy-First Marketing: With increasing data privacy regulations, marketers must adapt to a cookie-less future. 4. Hyper-Personalization: Delivering highly tailored experiences to individual users is becoming the norm. 5. Voice Search Optimization: Optimizing for voice search is essential as more consumers use voice assistants.',
    imageId: 'blog-post-2',
  },
  {
    id: '3',
    slug: 'building-a-strong-company-culture-in-a-remote-world',
    title: 'Building a Strong Company Culture in a Remote World',
    author: 'Emily Jones',
    date: '2024-07-05',
    summary: 'Learn how to foster a positive and productive company culture, even when your team is distributed.',
    content: 'The rise of remote work has presented new challenges for maintaining a cohesive company culture. This article provides actionable tips for business leaders: 1. Prioritize Communication: Use various tools to ensure clear and frequent communication. 2. Foster Connection: Organize virtual social events and team-building activities. 3. Recognize and Reward: Acknowledge employees\' contributions publicly and regularly. 4. Promote Work-Life Balance: Encourage employees to set boundaries and avoid burnout. 5. Embody Your Values: Lead by example and ensure your company\'s values are reflected in every decision.',
    imageId: 'blog-post-3',
  },
];
