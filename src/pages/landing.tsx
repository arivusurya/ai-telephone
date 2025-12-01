import { useState } from "react";
import {
  Phone,
  Zap,
  Brain,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  MessageSquare,
  Clock,
  Shield,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function App() {
  const [calls, setCalls] = useState(100);

  const calculatePrice = (callCount: number) => {
    if (callCount <= 100) return 49;
    if (callCount <= 500) return 149;
    if (callCount <= 1000) return 249;
    return 499;
  };

  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Knowledge-Powered AI",
      description:
        "Our AI agents use your company's knowledge base to provide accurate, contextual answers to every customer inquiry.",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "24/7 Availability",
      description:
        "Never miss a call again. Your AI agent works around the clock, handling unlimited concurrent conversations.",
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Natural Conversations",
      description:
        "Advanced natural language processing ensures conversations feel human, warm, and genuinely helpful.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Smart Analytics",
      description:
        "Gain insights from every conversation with detailed analytics, sentiment analysis, and performance metrics.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Setup",
      description:
        "Deploy your AI agent in minutes. Upload your knowledge base and start handling calls immediately.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Enterprise Security",
      description:
        "Bank-level encryption and compliance with GDPR, HIPAA, and SOC 2 standards to protect your data.",
    },
  ];

  const plans = [
    {
      name: "Starter",
      price: "$49",
      calls: "Up to 100 calls/month",
      features: [
        "Knowledge base integration",
        "Basic analytics",
        "Email support",
        "1 phone number",
      ],
    },
    {
      name: "Professional",
      price: "$149",
      calls: "Up to 500 calls/month",
      features: [
        "Everything in Starter",
        "Advanced analytics",
        "Priority support",
        "5 phone numbers",
        "Custom voice",
      ],
      popular: true,
    },
    {
      name: "Business",
      price: "$249",
      calls: "Up to 1,000 calls/month",
      features: [
        "Everything in Professional",
        "Dedicated account manager",
        "Custom integrations",
        "Unlimited phone numbers",
        "API access",
      ],
    },
    {
      name: "Enterprise",
      price: "Custom",
      calls: "Unlimited calls",
      features: [
        "Everything in Business",
        "Custom AI training",
        "SLA guarantee",
        "White-label option",
        "24/7 phone support",
      ],
    },
  ];

  const faqs = [
    {
      question: "How does the AI agent learn about my business?",
      answer:
        "You can upload your knowledge base in various formats (PDF, documents, website URLs). Our AI processes this information and uses it to answer customer questions accurately. You can update the knowledge base anytime.",
    },
    {
      question: "Can the AI handle complex customer queries?",
      answer:
        "Yes! Our AI uses advanced natural language processing to understand context and intent. For queries it can't handle, it can seamlessly transfer to a human agent while providing them with the conversation context.",
    },
    {
      question: "What languages does the AI support?",
      answer:
        "Our AI telephone agent supports over 50 languages and can automatically detect and respond in the customer's preferred language.",
    },
    {
      question: "How quickly can I get started?",
      answer:
        "Most customers are up and running within 24 hours. Simply sign up, upload your knowledge base, and configure your phone number. Our team is available to help with setup.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Absolutely. We use enterprise-grade encryption, comply with major security standards (GDPR, HIPAA, SOC 2), and never share your data with third parties. You maintain full ownership of your data.",
    },
    {
      question: "What happens if I exceed my call limit?",
      answer:
        "We'll notify you when you're approaching your limit. You can upgrade your plan anytime, or we'll automatically apply overage charges at a competitive rate. No calls will be dropped.",
    },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-blue-600">VoiceAI</span>
          </div>
          <nav className="hidden md:flex gap-8">
            <button
              onClick={() => scrollToSection("features")}
              className="text-gray-600 hover:text-blue-600 transition"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-gray-600 hover:text-blue-600 transition"
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-gray-600 hover:text-blue-600 transition"
            >
              FAQ
            </button>
          </nav>
          <Button className="bg-blue-600 text-white hover:bg-blue-700">
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            AI-Powered Customer Support
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 leading-tight">
            Never Miss a Customer Call Again
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Deploy an intelligent AI telephone agent that uses your knowledge
            base to handle customer inquiries 24/7 with human-like
            conversations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-blue-600 text-white hover:bg-blue-700 text-lg px-8"
            >
              Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50 text-lg px-8"
            >
              Watch Demo
            </Button>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            No credit card required • 14-day free trial
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to deliver exceptional customer service at
              scale
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border hover:border-blue-300 transition-all hover:shadow-md bg-white"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Calculator Section */}
      <section id="pricing" className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the plan that fits your business needs
            </p>
          </div>

          {/* Pricing Calculator */}
          <div className="max-w-md mx-auto mb-16">
            <Card className="border border-blue-200">
              <CardHeader>
                <CardTitle>Calculate Your Monthly Cost</CardTitle>
                <CardDescription className="text-gray-600">
                  Adjust the slider to see your pricing
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Monthly Calls</span>
                    <span className="text-sm font-bold text-blue-600">
                      {calls}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="2000"
                    step="50"
                    value={calls}
                    onChange={(e) => setCalls(Number(e.target.value))}
                    className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0</span>
                    <span>2000+</span>
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">Estimated Cost</span>
                    <span className="text-3xl font-bold text-blue-600">
                      ${calculatePrice(calls)}/mo
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pricing Plans */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative ${
                  plan.popular ? "border-blue-600 border-2" : "border"
                } bg-white`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.price !== "Custom" && (
                      <span className="text-gray-500">/month</span>
                    )}
                  </div>
                  <CardDescription className="text-base text-gray-600">
                    {plan.calls}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-gray-900 hover:bg-gray-800 text-white"
                    }`}
                  >
                    {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Got questions? We've got answers
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border rounded-lg px-6 hover:border-blue-300 transition bg-white"
              >
                <AccordionTrigger className="text-left font-semibold hover:text-blue-600 text-gray-900">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Customer Service?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of businesses using AI to deliver exceptional customer
            experiences
          </p>
          <Button
            size="lg"
            className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8"
          >
            Start Your Free Trial <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 text-gray-600 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">VoiceAI</span>
              </div>
              <p className="text-sm">
                Intelligent telephone agents for modern businesses
              </p>
            </div>
            <div>
              <h4 className="text-gray-900 font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    onClick={() => scrollToSection("features")}
                    className="hover:text-blue-600 transition"
                  >
                    Features
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("pricing")}
                    className="hover:text-blue-600 transition"
                  >
                    Pricing
                  </button>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600 transition">
                    Enterprise
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-gray-900 font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-blue-600 transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600 transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600 transition">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-gray-900 font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-blue-600 transition">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600 transition">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600 transition">
                    Status
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-300 pt-8 text-sm text-center">
            <p>&copy; 2024 VoiceAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
