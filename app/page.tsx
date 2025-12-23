'use client';

import { useState } from 'react';
import { 
  Rocket, Database, CreditCard, DollarSign, CheckCircle, 
  AlertCircle, Zap, Shield, Cloud, Server, Users, TrendingUp,
  ChevronDown, ChevronUp, ArrowRight, Star, Code, Layout,
  Layers, BarChart3, Settings, Globe, Lock, Wallet
} from 'lucide-react';

// Navigation Component
function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Rocket className="h-8 w-8 text-primary-600" />
            <span className="ml-2 text-xl font-bold text-gray-900">SaaS Blueprint</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#process" className="text-gray-600 hover:text-primary-600 transition">Process</a>
            <a href="#database" className="text-gray-600 hover:text-primary-600 transition">Database</a>
            <a href="#payment" className="text-gray-600 hover:text-primary-600 transition">Payment</a>
            <a href="#costs" className="text-gray-600 hover:text-primary-600 transition">Costs</a>
            <a href="#calculator" className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition">Calculator</a>
          </div>
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            <div className="space-y-1.5">
              <span className="block w-6 h-0.5 bg-gray-600"></span>
              <span className="block w-6 h-0.5 bg-gray-600"></span>
              <span className="block w-6 h-0.5 bg-gray-600"></span>
            </div>
          </button>
        </div>
        {isOpen && (
          <div className="md:hidden py-4 space-y-2">
            <a href="#process" className="block text-gray-600 py-2">Process</a>
            <a href="#database" className="block text-gray-600 py-2">Database</a>
            <a href="#payment" className="block text-gray-600 py-2">Payment</a>
            <a href="#costs" className="block text-gray-600 py-2">Costs</a>
            <a href="#calculator" className="block text-gray-600 py-2">Calculator</a>
          </div>
        )}
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section className="pt-24 pb-16 animated-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white py-20">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Build Your Profitable SaaS
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
            Complete guide to building a SaaS that makes money. Learn the entire process, 
            choose the right tech stack, and understand all costs involved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#process" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center justify-center gap-2">
              <Rocket className="w-5 h-5" /> Start Learning
            </a>
            <a href="#calculator" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition flex items-center justify-center gap-2">
              <DollarSign className="w-5 h-5" /> Cost Calculator
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Process Steps Section
function ProcessSection() {
  const steps = [
    {
      number: 1,
      title: "Idea Validation",
      description: "Before writing any code, validate your idea with real potential customers.",
      icon: <TrendingUp className="w-8 h-8" />,
      details: [
        "Identify a specific problem people are willing to pay to solve",
        "Talk to at least 50 potential customers",
        "Create a landing page to gauge interest",
        "Pre-sell or get letters of intent before building"
      ],
      duration: "2-4 weeks",
      cost: "$0-500"
    },
    {
      number: 2,
      title: "MVP Development",
      description: "Build the minimum viable product with core features only.",
      icon: <Code className="w-8 h-8" />,
      details: [
        "Choose your tech stack (see options below)",
        "Build only the core feature that solves the main problem",
        "Set up user authentication",
        "Create a simple but functional UI"
      ],
      duration: "4-12 weeks",
      cost: "$0-10,000"
    },
    {
      number: 3,
      title: "Database Setup",
      description: "Choose and configure your database for scalability.",
      icon: <Database className="w-8 h-8" />,
      details: [
        "Select appropriate database type (SQL vs NoSQL)",
        "Design your data schema",
        "Set up backups and security",
        "Plan for scaling"
      ],
      duration: "1-2 weeks",
      cost: "$0-100/month"
    },
    {
      number: 4,
      title: "Payment Integration",
      description: "Set up subscription billing and payment processing.",
      icon: <CreditCard className="w-8 h-8" />,
      details: [
        "Choose a payment processor",
        "Set up subscription plans",
        "Handle payment failures and retries",
        "Implement invoicing and receipts"
      ],
      duration: "1-2 weeks",
      cost: "2.9% + 30¢ per transaction"
    },
    {
      number: 5,
      title: "Launch & Marketing",
      description: "Launch your SaaS and start acquiring customers.",
      icon: <Rocket className="w-8 h-8" />,
      details: [
        "Create a launch strategy",
        "Set up analytics and tracking",
        "Start content marketing and SEO",
        "Run targeted ads if budget allows"
      ],
      duration: "Ongoing",
      cost: "$0-5,000/month"
    },
    {
      number: 6,
      title: "Scale & Optimize",
      description: "Grow your user base and optimize for profitability.",
      icon: <BarChart3 className="w-8 h-8" />,
      details: [
        "Reduce churn with better onboarding",
        "Upsell existing customers",
        "Automate support with documentation",
        "Expand features based on feedback"
      ],
      duration: "Ongoing",
      cost: "Variable"
    }
  ];

  return (
    <section id="process" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            6-Step SaaS Development Process
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Follow this proven process to build and launch your SaaS successfully.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="bg-white rounded-xl shadow-lg p-6 card-hover">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                  {step.icon}
                </div>
                <div className="ml-4">
                  <span className="text-sm text-primary-600 font-semibold">Step {step.number}</span>
                  <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                </div>
              </div>
              <p className="text-gray-600 mb-4">{step.description}</p>
              <ul className="space-y-2 mb-4">
                {step.details.map((detail, i) => (
                  <li key={i} className="flex items-start text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>
              <div className="flex justify-between text-sm border-t pt-4">
                <span className="text-gray-500">
                  <strong>Duration:</strong> {step.duration}
                </span>
                <span className="text-primary-600 font-semibold">{step.cost}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Database Options Section
function DatabaseSection() {
  const databases = [
    {
      name: "Supabase",
      type: "PostgreSQL + BaaS",
      icon: <Zap className="w-10 h-10" />,
      price: "Free - $25+/month",
      tier: "budget",
      description: "Open-source Firebase alternative with PostgreSQL database, authentication, and real-time subscriptions.",
      advantages: [
        "Generous free tier (500MB database, 2GB bandwidth)",
        "Built-in authentication",
        "Real-time subscriptions",
        "Auto-generated APIs",
        "Easy to use dashboard"
      ],
      disadvantages: [
        "Limited to PostgreSQL",
        "Vendor lock-in for some features",
        "Rate limits on free tier"
      ],
      bestFor: "Startups, MVPs, and small to medium applications"
    },
    {
      name: "Firebase",
      type: "NoSQL + BaaS",
      icon: <Cloud className="w-10 h-10" />,
      price: "Free - Pay as you go",
      tier: "budget",
      description: "Google's Backend-as-a-Service with NoSQL database, authentication, hosting, and more.",
      advantages: [
        "Very generous free tier",
        "Real-time database",
        "Excellent documentation",
        "Easy integration with Google services",
        "Offline support"
      ],
      disadvantages: [
        "NoSQL learning curve",
        "Can get expensive at scale",
        "Vendor lock-in",
        "Complex querying"
      ],
      bestFor: "Mobile apps, real-time applications, rapid prototyping"
    },
    {
      name: "PlanetScale",
      type: "Serverless MySQL",
      icon: <Globe className="w-10 h-10" />,
      price: "Free - $29+/month",
      tier: "mid",
      description: "Serverless MySQL platform with branching workflow and unlimited connections.",
      advantages: [
        "Horizontal scaling",
        "Database branching like Git",
        "Non-blocking schema changes",
        "Excellent performance"
      ],
      disadvantages: [
        "No foreign keys",
        "MySQL only",
        "Free tier has limits"
      ],
      bestFor: "Growing applications that need to scale"
    },
    {
      name: "MongoDB Atlas",
      type: "Document Database",
      icon: <Layers className="w-10 h-10" />,
      price: "Free - $57+/month",
      tier: "mid",
      description: "Fully managed document database with powerful querying and scaling capabilities.",
      advantages: [
        "Flexible schema",
        "Horizontal scaling",
        "Rich querying",
        "Global clusters"
      ],
      disadvantages: [
        "No ACID transactions (partially)",
        "Can be expensive",
        "Joins are complex"
      ],
      bestFor: "Applications with flexible data models"
    },
    {
      name: "AWS RDS",
      type: "Managed SQL",
      icon: <Server className="w-10 h-10" />,
      price: "$15-500+/month",
      tier: "enterprise",
      description: "Fully managed relational database service supporting multiple database engines.",
      advantages: [
        "Multiple engine options",
        "Enterprise reliability",
        "Automatic backups",
        "High availability options"
      ],
      disadvantages: [
        "Expensive",
        "Complex pricing",
        "AWS complexity"
      ],
      bestFor: "Enterprise applications with strict requirements"
    },
    {
      name: "Neon",
      type: "Serverless PostgreSQL",
      icon: <Zap className="w-10 h-10" />,
      price: "Free - $19+/month",
      tier: "budget",
      description: "Serverless PostgreSQL with branching, autoscaling, and bottomless storage.",
      advantages: [
        "Scales to zero",
        "Database branching",
        "Generous free tier",
        "Standard PostgreSQL"
      ],
      disadvantages: [
        "Relatively new",
        "Cold starts possible",
        "Limited regions"
      ],
      bestFor: "Side projects, startups, and cost-conscious teams"
    }
  ];

  return (
    <section id="database" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Database Options Comparison
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the right database based on your needs and budget.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {databases.map((db) => (
            <div key={db.name} className={`bg-white rounded-xl shadow-lg p-6 card-hover border-t-4 ${
              db.tier === 'budget' ? 'border-green-500' : 
              db.tier === 'mid' ? 'border-yellow-500' : 'border-purple-500'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <div className="text-primary-600">{db.icon}</div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  db.tier === 'budget' ? 'bg-green-100 text-green-700' :
                  db.tier === 'mid' ? 'bg-yellow-100 text-yellow-700' : 'bg-purple-100 text-purple-700'
                }`}>
                  {db.tier === 'budget' ? '💰 Budget' : db.tier === 'mid' ? '⚡ Mid-Range' : '🏢 Enterprise'}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{db.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{db.type}</p>
              <p className="text-2xl font-bold text-primary-600 mb-4">{db.price}</p>
              <p className="text-gray-600 text-sm mb-4">{db.description}</p>
              
              <div className="mb-4">
                <h4 className="font-semibold text-green-600 mb-2 flex items-center">
                  <CheckCircle className="w-4 h-4 mr-1" /> Advantages
                </h4>
                <ul className="space-y-1">
                  {db.advantages.map((adv, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start">
                      <span className="text-green-500 mr-2">+</span> {adv}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mb-4">
                <h4 className="font-semibold text-red-600 mb-2 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" /> Disadvantages
                </h4>
                <ul className="space-y-1">
                  {db.disadvantages.map((dis, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start">
                      <span className="text-red-500 mr-2">-</span> {dis}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-4 border-t">
                <p className="text-sm text-gray-500">
                  <strong>Best for:</strong> {db.bestFor}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Payment Options Section
function PaymentSection() {
  const payments = [
    {
      name: "Stripe",
      icon: <CreditCard className="w-10 h-10" />,
      fees: "2.9% + 30¢",
      subscriptionFee: "+0.5% for recurring",
      popularity: 95,
      description: "Industry-leading payment processor with excellent developer experience.",
      advantages: [
        "Best documentation and SDKs",
        "Stripe Billing for subscriptions",
        "Customer portal included",
        "Global payment support",
        "Fraud protection included",
        "Stripe Tax for compliance"
      ],
      disadvantages: [
        "Higher fees for international",
        "Account holds possible",
        "Complex for simple use cases"
      ],
      integrations: ["Stripe Checkout", "Stripe Elements", "Stripe Billing", "Customer Portal"],
      bestFor: "Most SaaS businesses - industry standard"
    },
    {
      name: "Paddle",
      icon: <Wallet className="w-10 h-10" />,
      fees: "5% + 50¢",
      subscriptionFee: "Included",
      popularity: 70,
      description: "Merchant of Record - handles all taxes and compliance for you.",
      advantages: [
        "Handles all global taxes",
        "No need for business entity in each country",
        "Subscription management included",
        "Chargeback protection",
        "Complete checkout solution"
      ],
      disadvantages: [
        "Higher fees",
        "Less flexibility",
        "Payout delays",
        "Limited customization"
      ],
      integrations: ["Paddle.js", "Webhooks", "API"],
      bestFor: "Solo founders, indie hackers, international sales"
    },
    {
      name: "LemonSqueezy",
      icon: <Star className="w-10 h-10" />,
      fees: "5% + 50¢",
      subscriptionFee: "Included",
      popularity: 60,
      description: "Modern Merchant of Record focused on digital products and SaaS.",
      advantages: [
        "Beautiful checkout experience",
        "Handles taxes globally",
        "Built-in affiliate system",
        "License key management",
        "Easy to set up"
      ],
      disadvantages: [
        "Higher fees than Stripe",
        "Newer company",
        "Limited features vs Paddle",
        "Slower payouts"
      ],
      integrations: ["JavaScript SDK", "Webhooks", "REST API"],
      bestFor: "Digital products, software licenses, indie developers"
    },
    {
      name: "PayPal",
      icon: <DollarSign className="w-10 h-10" />,
      fees: "2.9% + 30¢",
      subscriptionFee: "Included",
      popularity: 80,
      description: "Most recognized payment brand with global reach.",
      advantages: [
        "High trust with consumers",
        "PayPal balance payments",
        "Global recognition",
        "Buyer protection"
      ],
      disadvantages: [
        "Account holds common",
        "Disputes favor buyers",
        "Outdated developer experience",
        "Limited customization"
      ],
      integrations: ["PayPal Buttons", "Checkout", "Subscriptions"],
      bestFor: "Consumer products, global audience"
    },
    {
      name: "Gumroad",
      icon: <Zap className="w-10 h-10" />,
      fees: "10%",
      subscriptionFee: "Included",
      popularity: 50,
      description: "Simple selling platform for creators and digital products.",
      advantages: [
        "Dead simple setup",
        "No technical knowledge needed",
        "Handles everything",
        "Built-in storefront"
      ],
      disadvantages: [
        "High fees",
        "Limited branding",
        "Less professional",
        "Limited features"
      ],
      integrations: ["Embed", "Direct links"],
      bestFor: "Creators, quick launches, testing ideas"
    }
  ];

  return (
    <section id="payment" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Payment & Subscription Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Compare payment processors for your SaaS subscription billing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {payments.map((payment) => (
            <div key={payment.name} className="bg-white rounded-xl shadow-lg p-6 card-hover">
              <div className="flex items-center justify-between mb-4">
                <div className="text-primary-600">{payment.icon}</div>
                <div className="flex items-center">
                  <div className="w-24 h-2 bg-gray-200 rounded-full">
                    <div 
                      className="h-2 bg-primary-600 rounded-full" 
                      style={{ width: `${payment.popularity}%` }}
                    ></div>
                  </div>
                  <span className="ml-2 text-xs text-gray-500">{payment.popularity}%</span>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{payment.name}</h3>
              
              <div className="flex gap-4 mb-4">
                <div className="bg-primary-50 px-3 py-2 rounded-lg">
                  <p className="text-xs text-gray-500">Transaction Fee</p>
                  <p className="font-bold text-primary-600">{payment.fees}</p>
                </div>
                <div className="bg-gray-50 px-3 py-2 rounded-lg">
                  <p className="text-xs text-gray-500">Subscription</p>
                  <p className="font-bold text-gray-700">{payment.subscriptionFee}</p>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{payment.description}</p>
              
              <div className="mb-4">
                <h4 className="font-semibold text-green-600 mb-2 text-sm">✓ Advantages</h4>
                <ul className="space-y-1">
                  {payment.advantages.slice(0, 4).map((adv, i) => (
                    <li key={i} className="text-xs text-gray-600">• {adv}</li>
                  ))}
                </ul>
              </div>
              
              <div className="mb-4">
                <h4 className="font-semibold text-red-600 mb-2 text-sm">✗ Disadvantages</h4>
                <ul className="space-y-1">
                  {payment.disadvantages.slice(0, 3).map((dis, i) => (
                    <li key={i} className="text-xs text-gray-600">• {dis}</li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-4 border-t">
                <p className="text-xs text-gray-500 mb-2">
                  <strong>Best for:</strong> {payment.bestFor}
                </p>
                <div className="flex flex-wrap gap-1">
                  {payment.integrations.map((int, i) => (
                    <span key={i} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                      {int}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Cost Tiers Section
function CostTiersSection() {
  const tiers = [
    {
      name: "Bootstrapper",
      subtitle: "Side Project / MVP",
      monthlyMin: 0,
      monthlyMax: 50,
      startupCost: "0-500",
      icon: "🚀",
      color: "green",
      description: "Perfect for validating your idea with minimal investment. Use free tiers and your own time.",
      stack: [
        { item: "Frontend", choice: "Next.js / Nuxt.js (Free)", cost: "$0" },
        { item: "Hosting", choice: "Vercel / Netlify Free", cost: "$0" },
        { item: "Database", choice: "Supabase Free / Neon Free", cost: "$0" },
        { item: "Auth", choice: "Supabase Auth / Clerk Free", cost: "$0" },
        { item: "Payments", choice: "Stripe (pay per transaction)", cost: "2.9% + 30¢" },
        { item: "Email", choice: "Resend Free / Mailgun Free", cost: "$0" },
        { item: "Domain", choice: ".com domain", cost: "$12/year" }
      ],
      pros: ["No upfront cost", "Free to experiment", "Learn everything yourself", "Keep 100% equity"],
      cons: ["Limited scale", "More manual work", "Slower development", "No support"]
    },
    {
      name: "Lean Startup",
      subtitle: "Early Stage / Growing",
      monthlyMin: 50,
      monthlyMax: 200,
      startupCost: "500-2,000",
      icon: "⚡",
      color: "blue",
      recommended: true,
      description: "Best balance of cost and features. Professional tools without breaking the bank.",
      stack: [
        { item: "Frontend", choice: "Next.js + Vercel Pro", cost: "$20/mo" },
        { item: "Database", choice: "Supabase Pro / PlanetScale", cost: "$25-29/mo" },
        { item: "Auth", choice: "Clerk / Auth0 Starter", cost: "$0-25/mo" },
        { item: "Payments", choice: "Stripe + Billing", cost: "2.9% + 30¢ + 0.5%" },
        { item: "Email", choice: "Resend Pro / Postmark", cost: "$20/mo" },
        { item: "Analytics", choice: "Plausible / Mixpanel", cost: "$9-25/mo" },
        { item: "Support", choice: "Intercom Starter / Crisp", cost: "$0-29/mo" }
      ],
      pros: ["Professional features", "Better reliability", "Some automation", "Priority support"],
      cons: ["Monthly commitments", "Still some manual work", "Limited team seats"]
    },
    {
      name: "Growth Stage",
      subtitle: "Scaling / Team",
      monthlyMin: 200,
      monthlyMax: 1000,
      startupCost: "5,000-20,000",
      icon: "📈",
      color: "purple",
      description: "For teams with revenue ready to scale. Premium tools and better performance.",
      stack: [
        { item: "Frontend", choice: "Vercel Team + Edge", cost: "$150/mo" },
        { item: "Database", choice: "PlanetScale Team / Supabase Team", cost: "$59-99/mo" },
        { item: "Auth", choice: "Auth0 Professional", cost: "$150/mo" },
        { item: "Payments", choice: "Stripe + Tax + Radar", cost: "3.4% + tax fees" },
        { item: "Email", choice: "SendGrid / Postmark", cost: "$50-100/mo" },
        { item: "Monitoring", choice: "Datadog / Sentry", cost: "$100-200/mo" },
        { item: "CDN", choice: "Cloudflare Pro", cost: "$20/mo" }
      ],
      pros: ["Enterprise features", "Team collaboration", "Better performance", "Full support"],
      cons: ["Significant monthly cost", "More complexity", "Contract negotiations"]
    },
    {
      name: "Enterprise",
      subtitle: "Large Scale / High Traffic",
      monthlyMin: 1000,
      monthlyMax: 10000,
      startupCost: "50,000+",
      icon: "🏢",
      color: "yellow",
      description: "For established businesses with high traffic and strict requirements.",
      stack: [
        { item: "Infrastructure", choice: "AWS / GCP / Azure", cost: "$500-5000/mo" },
        { item: "Database", choice: "AWS RDS / Cloud SQL", cost: "$200-1000/mo" },
        { item: "Auth", choice: "Okta / Auth0 Enterprise", cost: "$500+/mo" },
        { item: "Payments", choice: "Stripe Enterprise", cost: "Custom rates" },
        { item: "Security", choice: "WAF, DDoS, SOC2", cost: "$500+/mo" },
        { item: "Team", choice: "DevOps, Support", cost: "$10k+/mo" },
        { item: "Legal", choice: "Compliance, Contracts", cost: "Variable" }
      ],
      pros: ["Unlimited scale", "Enterprise security", "SLAs guaranteed", "Dedicated support"],
      cons: ["Very expensive", "Complex management", "Long sales cycles", "Vendor negotiations"]
    }
  ];

  return (
    <section id="costs" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Complete Cost Breakdown
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From free to enterprise - choose the tier that matches your stage and budget.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {tiers.map((tier) => (
            <div 
              key={tier.name} 
              className={`bg-white rounded-xl shadow-lg overflow-hidden card-hover ${
                tier.recommended ? 'ring-2 ring-primary-500 relative' : ''
              }`}
            >
              {tier.recommended && (
                <div className="absolute top-0 right-0 bg-primary-500 text-white text-xs px-3 py-1 rounded-bl-lg font-semibold">
                  RECOMMENDED
                </div>
              )}
              
              <div className={`p-6 ${
                tier.color === 'green' ? 'bg-gradient-to-br from-green-500 to-emerald-600' :
                tier.color === 'blue' ? 'bg-gradient-to-br from-blue-500 to-indigo-600' :
                tier.color === 'purple' ? 'bg-gradient-to-br from-purple-500 to-violet-600' :
                'bg-gradient-to-br from-yellow-500 to-orange-600'
              } text-white`}>
                <div className="text-4xl mb-2">{tier.icon}</div>
                <h3 className="text-xl font-bold">{tier.name}</h3>
                <p className="text-sm opacity-90">{tier.subtitle}</p>
                <div className="mt-4">
                  <p className="text-3xl font-bold">${tier.monthlyMin}-{tier.monthlyMax}</p>
                  <p className="text-sm opacity-75">per month</p>
                </div>
                <p className="text-sm mt-2 opacity-75">Startup cost: ${tier.startupCost}</p>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 text-sm mb-4">{tier.description}</p>
                
                <h4 className="font-semibold text-gray-900 mb-3">Tech Stack</h4>
                <div className="space-y-2 mb-4">
                  {tier.stack.slice(0, 5).map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-gray-500">{item.item}</span>
                      <span className="text-gray-900 font-medium">{item.cost}</span>
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <h5 className="text-green-600 font-semibold text-sm mb-2">Pros</h5>
                    <ul className="space-y-1">
                      {tier.pros.slice(0, 2).map((pro, i) => (
                        <li key={i} className="text-xs text-gray-600">✓ {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-red-600 font-semibold text-sm mb-2">Cons</h5>
                    <ul className="space-y-1">
                      {tier.cons.slice(0, 2).map((con, i) => (
                        <li key={i} className="text-xs text-gray-600">✗ {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Cost Calculator Section
function CostCalculator() {
  const [users, setUsers] = useState(100);
  const [pricePerUser, setPricePerUser] = useState(29);
  const [tier, setTier] = useState('lean');
  const [paymentProcessor, setPaymentProcessor] = useState('stripe');

  const tierCosts: { [key: string]: number } = {
    bootstrap: 25,
    lean: 150,
    growth: 600,
    enterprise: 3000
  };

  const paymentFees: { [key: string]: { percent: number; fixed: number } } = {
    stripe: { percent: 2.9, fixed: 0.30 },
    paddle: { percent: 5, fixed: 0.50 },
    lemon: { percent: 5, fixed: 0.50 },
    paypal: { percent: 2.9, fixed: 0.30 }
  };

  const monthlyRevenue = users * pricePerUser;
  const infrastructureCost = tierCosts[tier];
  const paymentCost = monthlyRevenue * (paymentFees[paymentProcessor].percent / 100) + 
                      (users * paymentFees[paymentProcessor].fixed);
  const totalCosts = infrastructureCost + paymentCost;
  const profit = monthlyRevenue - totalCosts;
  const profitMargin = (profit / monthlyRevenue * 100) || 0;

  return (
    <section id="calculator" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            💰 Profitability Calculator
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Estimate your SaaS profitability based on users, pricing, and infrastructure choices.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Inputs */}
          <div className="bg-gray-800 rounded-xl p-8">
            <h3 className="text-xl font-bold mb-6">Configure Your SaaS</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Number of Paying Users
                </label>
                <input
                  type="range"
                  min="10"
                  max="10000"
                  value={users}
                  onChange={(e) => setUsers(Number(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-sm text-gray-400 mt-1">
                  <span>10</span>
                  <span className="text-primary-400 font-bold text-lg">{users.toLocaleString()}</span>
                  <span>10,000</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Monthly Price per User ($)
                </label>
                <input
                  type="range"
                  min="5"
                  max="499"
                  value={pricePerUser}
                  onChange={(e) => setPricePerUser(Number(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-sm text-gray-400 mt-1">
                  <span>$5</span>
                  <span className="text-primary-400 font-bold text-lg">${pricePerUser}</span>
                  <span>$499</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Infrastructure Tier
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'bootstrap', label: 'Bootstrap', cost: '$25/mo' },
                    { id: 'lean', label: 'Lean Startup', cost: '$150/mo' },
                    { id: 'growth', label: 'Growth', cost: '$600/mo' },
                    { id: 'enterprise', label: 'Enterprise', cost: '$3k/mo' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTier(t.id)}
                      className={`p-3 rounded-lg border text-left transition ${
                        tier === t.id 
                          ? 'border-primary-500 bg-primary-500/20' 
                          : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <p className="font-medium">{t.label}</p>
                      <p className="text-sm text-gray-400">{t.cost}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Payment Processor
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'stripe', label: 'Stripe', fee: '2.9% + 30¢' },
                    { id: 'paddle', label: 'Paddle', fee: '5% + 50¢' },
                    { id: 'lemon', label: 'LemonSqueezy', fee: '5% + 50¢' },
                    { id: 'paypal', label: 'PayPal', fee: '2.9% + 30¢' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPaymentProcessor(p.id)}
                      className={`p-3 rounded-lg border text-left transition ${
                        paymentProcessor === p.id 
                          ? 'border-primary-500 bg-primary-500/20' 
                          : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <p className="font-medium">{p.label}</p>
                      <p className="text-sm text-gray-400">{p.fee}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="bg-gradient-to-br from-primary-600 to-purple-700 rounded-xl p-8">
            <h3 className="text-xl font-bold mb-6">Monthly Projections</h3>
            
            <div className="space-y-6">
              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-sm text-white/70">Monthly Revenue</p>
                <p className="text-3xl font-bold">${monthlyRevenue.toLocaleString()}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <p className="text-sm text-white/70">Infrastructure Cost</p>
                  <p className="text-xl font-bold">${infrastructureCost.toLocaleString()}</p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <p className="text-sm text-white/70">Payment Fees</p>
                  <p className="text-xl font-bold">${paymentCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                </div>
              </div>

              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-sm text-white/70">Total Costs</p>
                <p className="text-2xl font-bold text-red-300">-${totalCosts.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
              </div>

              <div className="bg-white rounded-lg p-6 text-gray-900">
                <p className="text-sm text-gray-500">Net Profit</p>
                <p className={`text-4xl font-bold ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${profit.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Profit Margin: <span className={`font-bold ${profitMargin >= 70 ? 'text-green-600' : profitMargin >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {profitMargin.toFixed(1)}%
                  </span>
                </p>
              </div>

              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-sm text-white/70">Annual Revenue</p>
                <p className="text-2xl font-bold">${(monthlyRevenue * 12).toLocaleString()}</p>
              </div>

              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-sm text-white/70">Annual Profit</p>
                <p className={`text-2xl font-bold ${profit >= 0 ? 'text-green-300' : 'text-red-300'}`}>
                  ${(profit * 12).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Key Metrics Section
function KeyMetrics() {
  const metrics = [
    {
      title: "Monthly Recurring Revenue (MRR)",
      description: "The predictable revenue your SaaS generates each month from subscriptions.",
      formula: "MRR = Number of Customers × Average Revenue Per User",
      target: "Aim for 10-20% month-over-month growth in early stages"
    },
    {
      title: "Customer Acquisition Cost (CAC)",
      description: "How much it costs to acquire a new customer.",
      formula: "CAC = Total Sales & Marketing Costs / Number of New Customers",
      target: "Recover CAC within 12 months for healthy unit economics"
    },
    {
      title: "Lifetime Value (LTV)",
      description: "Total revenue expected from a customer over their lifetime.",
      formula: "LTV = ARPU × Average Customer Lifespan",
      target: "LTV should be at least 3x your CAC"
    },
    {
      title: "Churn Rate",
      description: "Percentage of customers who cancel their subscription.",
      formula: "Churn = Customers Lost / Total Customers × 100",
      target: "Keep monthly churn under 5%, ideally under 2%"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Key SaaS Metrics to Track
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Understand these metrics to optimize your SaaS for profitability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {metrics.map((metric) => (
            <div key={metric.title} className="bg-white rounded-xl shadow-lg p-6 card-hover">
              <h3 className="text-xl font-bold text-gray-900 mb-3">{metric.title}</h3>
              <p className="text-gray-600 mb-4">{metric.description}</p>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-500 mb-1">Formula:</p>
                <p className="font-mono text-sm text-primary-600">{metric.formula}</p>
              </div>
              <div className="flex items-start">
                <TrendingUp className="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                <p className="text-sm text-gray-600">{metric.target}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Quick Start Recommendations
function QuickStart() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            🚀 Quick Start Recommendation
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The optimal stack for starting your SaaS with minimal cost and maximum speed.
          </p>
        </div>

        <div className="bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Recommended Stack</h3>
              <div className="space-y-4">
                {[
                  { category: "Framework", choice: "Next.js 14", reason: "Best DX, full-stack, excellent performance" },
                  { category: "Hosting", choice: "Vercel", reason: "Free tier, automatic deployments, edge functions" },
                  { category: "Database", choice: "Supabase", reason: "Free tier, auth included, real-time, PostgreSQL" },
                  { category: "Payments", choice: "Stripe", reason: "Industry standard, best docs, Billing included" },
                  { category: "Email", choice: "Resend", reason: "Developer-first, generous free tier" },
                  { category: "Analytics", choice: "Plausible", reason: "Privacy-focused, simple, affordable" }
                ].map((item) => (
                  <div key={item.category} className="bg-white/10 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white/70 text-sm">{item.category}</span>
                      <span className="font-bold">{item.choice}</span>
                    </div>
                    <p className="text-sm text-white/70">{item.reason}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-6">Monthly Cost Breakdown</h3>
              <div className="bg-white rounded-xl p-6 text-gray-900">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Vercel (Free Tier)</span>
                    <span className="font-bold text-green-600">$0</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Supabase (Free Tier)</span>
                    <span className="font-bold text-green-600">$0</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Domain (.com)</span>
                    <span className="font-bold">$1/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Resend (Free Tier)</span>
                    <span className="font-bold text-green-600">$0</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Stripe</span>
                    <span className="font-bold">2.9% + 30¢</span>
                  </div>
                  <div className="border-t pt-3 mt-3 flex justify-between text-lg">
                    <span className="font-bold">Total Fixed Cost</span>
                    <span className="font-bold text-green-600">~$1/month</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 bg-white/10 rounded-lg p-4">
                <h4 className="font-bold mb-2">💡 Pro Tips</h4>
                <ul className="space-y-2 text-sm text-white/90">
                  <li>• Start with free tiers - upgrade only when needed</li>
                  <li>• Focus on getting paying customers before scaling infrastructure</li>
                  <li>• Use boilerplates like ShipFast or Saas-UI to move faster</li>
                  <li>• Validate before building - talk to customers first!</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <Rocket className="h-8 w-8 text-primary-400" />
            <span className="ml-2 text-xl font-bold">SaaS Blueprint</span>
          </div>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Your complete guide to building a profitable SaaS business. From idea validation 
            to scaling - everything you need to succeed.
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <a href="#process" className="hover:text-white transition">Process</a>
            <a href="#database" className="hover:text-white transition">Database</a>
            <a href="#payment" className="hover:text-white transition">Payments</a>
            <a href="#costs" className="hover:text-white transition">Costs</a>
            <a href="#calculator" className="hover:text-white transition">Calculator</a>
          </div>
          <p className="mt-8 text-sm text-gray-500">
            © 2024 SaaS Blueprint. Built with ❤️ for entrepreneurs.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <ProcessSection />
      <DatabaseSection />
      <PaymentSection />
      <CostTiersSection />
      <CostCalculator />
      <KeyMetrics />
      <QuickStart />
      <Footer />
    </main>
  );
}
