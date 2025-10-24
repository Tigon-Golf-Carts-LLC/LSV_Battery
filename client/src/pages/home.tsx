import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import ProductCard from "@/components/product-card";
import BatterySelectorQuiz from "@/components/battery-selector-quiz";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Settings, Shield, Truck, GraduationCap, Wrench, Star, CheckCircle } from "lucide-react";
import { type Product } from "@shared/schema";
import { useDocumentHead } from "@/hooks/use-document-head";

export default function Home() {
  // Set SEO metadata
  useDocumentHead({
    title: "Low Speed Vehicle Batteries - Premium LSV, Golf Cart, NEV & MSV Battery Solutions",
    description: "Premium Low Speed Vehicle Batteries for LSV, Golf Carts, NEV & MSV. 96+ professional-grade battery configurations with expert support. Call 1-844-888-7732.",
    ogImage: "/hero-background.jpg",
    ogImageWidth: 1200,
    ogImageHeight: 630
  });

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  // Get featured products (first 4 from each category)
  const featuredProducts = products.slice(0, 4);

  const categories = [
    {
      name: "Golf Cart Batteries",
      slug: "golf-cart",
      description: "Premium Golf Cart Batteries for reliable performance on the course. 6V, 8V & 12V configurations available.",
      image: "/attached_assets/LSV Batteries_1761233627794.png",
      icon: "🏌️",
      count: 24
    },
    {
      name: "LSV Batteries",
      slug: "lsv",
      description: "Premium Low Speed Vehicle (LSV) Batteries designed for neighborhood transportation and utility applications. Industry-leading LSV battery solutions.",
      image: "/attached_assets/LSV Batteries_1761233627794.png",
      icon: "🚗",
      count: 24
    },
    {
      name: "NEV Batteries",
      slug: "nev",
      description: "Neighborhood Electric Vehicle (NEV) Batteries meeting DOT regulations for street-legal operation.",
      image: "/attached_assets/LSV Batteries_1761233627794.png",
      icon: "🏠",
      count: 24
    },
    {
      name: "MSV Batteries",
      slug: "msv",
      description: "Medium Speed Vehicle (MSV) Batteries for enhanced performance and extended range applications.",
      image: "/attached_assets/LSV Batteries_1761233627794.png",
      icon: "⚡",
      count: 24
    }
  ];

  const benefits = [
    {
      icon: Settings,
      title: "96+ Battery Configurations",
      description: "Complete lineup covering every voltage, capacity and technology combination for Golf Cart Batteries and electric vehicles.",
      color: "tigon-blue"
    },
    {
      icon: Phone,
      title: "Expert Phone Support",
      description: "Talk directly to Low Speed Vehicle Battery specialists. Get personalized advice for your specific LSV, Golf Cart or electric vehicle needs.",
      color: "tigon-blue"
    },
    {
      icon: Truck,
      title: "Fast Nationwide Shipping",
      description: "Quick delivery of Low Speed Vehicle Batteries across the country. Get your LSV or Golf Cart back on the road faster.",
      color: "tigon-blue"
    },
    {
      icon: Shield,
      title: "Industry-Leading Warranty",
      description: "Comprehensive warranty coverage on all Low Speed Vehicle Batteries, Golf Cart Batteries and electric vehicle battery solutions.",
      color: "tigon-blue"
    },
    {
      icon: GraduationCap,
      title: "Educational Resources",
      description: "Comprehensive guides on Low Speed Vehicle Batteries, Golf Cart Batteries, voltage systems, maintenance and installation from LSV battery experts.",
      color: "tigon-blue"
    },
    {
      icon: Wrench,
      title: "Professional Installation",
      description: "Expert installation services and detailed guides ensure optimal performance of your Low Speed Vehicle Battery system.",
      color: "tigon-blue"
    }
  ];

  const testimonials = [
    {
      rating: 5,
      text: "Low Speed Vehicle Batteries transformed my golf cart performance! The 6V-225 Golf Cart Batteries have been running strong for 3 years. Excellent customer support when I called 1-844-888-7732.",
      author: "John Smith",
      title: "Golf Course Manager, Texas",
      initials: "JS"
    },
    {
      rating: 5,
      text: "Outstanding LSV Batteries from Low Speed Vehicle Batteries! Perfect for our neighborhood electric vehicles. The phone support at 1-844-888-7732 helped us choose exactly what we needed.",
      author: "Maria Rodriguez",
      title: "Fleet Manager, California",
      initials: "MR"
    },
    {
      rating: 5,
      text: "Low Speed Vehicle Batteries' lithium solutions are incredible! Extended range and fast charging. The expert advice I received when calling 1-844-888-7732 was invaluable.",
      author: "Bob Kim",
      title: "LSV Fleet Owner, Florida",
      initials: "BK"
    }
  ];

  const educationalContent = [
    {
      title: "Complete Low Speed Vehicle Battery Guide 2025",
      description: "Everything you need to know about Low Speed Vehicle Batteries: voltage configurations, LSV battery options, maintenance tips and installation.",
      readTime: "5 min read",
      category: "GUIDE",
      image: "/attached_assets/LSV Batteries_1761233627794.png"
    },
    {
      title: "Understanding Battery Technologies",
      description: "Compare Flooded Lead-Acid, AGM, Gel and Lithium technologies. Low Speed Vehicle Batteries explains pros, cons and best applications.",
      readTime: "8 min read",
      category: "TECHNICAL",
      image: "/attached_assets/LSV Batteries_1761233627794.png"
    },
    {
      title: "LSV & Golf Cart Battery Requirements",
      description: "Learn the power needs for LSV, Golf Carts, NEV & MSV applications. Low Speed Vehicle Batteries selection guide for each vehicle type.",
      readTime: "6 min read",
      category: "VEHICLES",
      image: "/attached_assets/LSV Batteries_1761233627794.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <Hero />

      {/* Product Categories Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Low Speed Vehicle Batteries for Every Electric Vehicle
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2">
              From premium LSV Batteries to Golf Cart Batteries and specialized NEV & MSV solutions, Low Speed Vehicle Batteries offers the complete lineup for all your electric vehicle needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {categories.map((category) => (
              <Card key={category.slug} className="card-hover overflow-hidden border-2 border-transparent hover:border-tigon-red">
                <img 
                  src={category.image}
                  alt={`${category.name} by Low Speed Vehicle Batteries`}
                  className="w-full h-40 sm:h-48 object-contain bg-gray-50" 
                  data-testid={`img-category-${category.slug}`}
                />
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center mb-3">
                    <span className="text-xl sm:text-2xl mr-2 sm:mr-3">{category.icon}</span>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">{category.name}</h3>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600 mb-4">{category.description}</p>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
                    <Link href={`/products/${category.slug}`}>
                      <span className="text-tigon-green font-semibold hover:underline cursor-pointer text-sm sm:text-base min-h-[44px] flex items-center" data-testid={`link-category-${category.slug}`}>
                        View All {category.name} →
                      </span>
                    </Link>
                    <Badge className="bg-tigon-blue text-white text-xs sm:text-sm">
                      {category.count} Models
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12">
            <a href="tel:1-844-888-7732" className="inline-block w-full sm:w-auto">
              <Button size="lg" className="bg-tigon-blue text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg hover:bg-blue-700 w-full sm:w-auto min-h-[56px]" data-testid="button-help-choosing">
                <Phone className="h-5 w-5 mr-2 flex-shrink-0" />
                <span className="text-sm sm:text-base lg:text-lg">Need Help? Call: 1-844-888-7732</span>
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Battery Selector Section */}
      <section className="py-12 sm:py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Find Your Perfect Low Speed Vehicle Battery Match
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2">
              Our Battery Selector Quiz helps you choose the optimal low speed vehicle battery from our complete lineup of 96+ LSV, Golf Cart, NEV & MSV battery configurations.
            </p>
          </div>

          <BatterySelectorQuiz />
        </div>
      </section>

      {/* Why Choose Low Speed Vehicle Batteries Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Why LSV & Golf Cart Owners Choose Low Speed Vehicle Batteries
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2">
              Over 10,000 customers trust Low Speed Vehicle Batteries for reliable LSV, Golf Cart, NEV & MSV power solutions. Here's why we're the industry leader.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`bg-${benefit.color}/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <Icon className={`text-${benefit.color} h-8 w-8`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <a href="tel:1-844-888-7732">
              <Button size="lg" className="bg-tigon-red text-white px-8 py-4 text-lg hover:bg-blue-700">
                <Phone className="h-5 w-5 mr-2" />
                Experience LSV Battery Excellence: Call 1-844-888-7732
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Popular Products Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Popular Low Speed Vehicle Battery Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Top-selling Low Speed Vehicle Batteries, LSV Batteries and Golf Cart Battery solutions trusted by thousands of customers nationwide.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                showBestSeller={index === 0}
              />
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/products" className="w-full sm:w-auto">
              <Button size="lg" className="bg-tigon-red text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg hover:bg-blue-700 w-full sm:w-auto min-h-[56px]" data-testid="button-view-all">
                <Settings className="h-5 w-5 mr-2 flex-shrink-0" />
                <span>View All 96+ Models</span>
              </Button>
            </Link>
            <a href="tel:1-844-888-7732" className="w-full sm:w-auto">
              <Button size="lg" className="bg-tigon-blue text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg hover:bg-blue-700 w-full sm:w-auto min-h-[56px]" data-testid="button-questions">
                <Phone className="h-5 w-5 mr-2 flex-shrink-0" />
                <span>Questions? Call Now</span>
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Educational Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Low Speed Vehicle Batteries Educational Resources
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn everything about Low Speed Vehicle Batteries, LSV Batteries, Golf Cart Batteries, and battery maintenance from our LSV battery experts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {educationalContent.map((article, index) => (
              <Card key={index} className="card-hover overflow-hidden">
                <img 
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-contain bg-gray-50" 
                />
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <Badge 
                      className={`text-white mr-2 ${
                        article.category === 'GUIDE' ? 'bg-tigon-blue' :
                        article.category === 'TECHNICAL' ? 'bg-tigon-red' :
                        'bg-tigon-blue'
                      }`}
                    >
                      {article.category}
                    </Badge>
                    <span className="text-gray-500 text-sm">{article.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{article.title}</h3>
                  <p className="text-gray-600 mb-4">{article.description}</p>
                  <Link href="/battery-guide">
                    <span className="text-tigon-green font-semibold hover:underline flex items-center cursor-pointer">
                      Read Guide <span className="ml-2">→</span>
                    </span>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="tel:1-844-888-7732">
              <Button size="lg" className="bg-tigon-blue text-white px-8 py-4 text-lg hover:bg-blue-700">
                <Phone className="h-5 w-5 mr-2" />
                Still Have Questions? Call LSV Battery Experts: 1-844-888-7732
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Customers Say About Low Speed Vehicle Batteries
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Over 10,000 satisfied customers trust Low Speed Vehicle Batteries for their LSV, Golf Cart, NEV & MSV battery needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="p-0">
                  <div className="flex items-center mb-4">
                    <div className="text-yellow-400 flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <span className="text-gray-500 text-sm ml-2">5.0/5</span>
                  </div>
                  <blockquote className="text-gray-700 mb-4">
                    "{testimonial.text}"
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-tigon-red rounded-full flex items-center justify-center text-white font-semibold mr-3">
                      {testimonial.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.author}</div>
                      <div className="text-gray-600 text-sm">{testimonial.title}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Card className="max-w-2xl mx-auto p-8">
              <CardContent className="p-0 text-center">
                <div className="text-4xl font-bold text-tigon-green mb-2">10,000+</div>
                <div className="text-xl font-semibold text-gray-900 mb-2">Satisfied Customers</div>
                <div className="text-gray-600 mb-6">Trust Low Speed Vehicle Batteries for LSV, Golf Cart, NEV & MSV solutions nationwide</div>
                <a href="tel:1-844-888-7732">
                  <Button className="bg-tigon-red text-white px-8 py-3 hover:bg-blue-700">
                    <Phone className="h-4 w-4 mr-2" />
                    Join Our Happy Customers: 1-844-888-7732
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-gray-900">
            Ready to Power Up with Low Speed Vehicle Batteries?
          </h2>
          <p className="text-xl mb-8 text-gray-600 max-w-3xl mx-auto">
            Get expert advice on Low Speed Vehicle Batteries, LSV Batteries, Golf Cart Batteries, NEV & MSV solutions. Our battery specialists are standing by to help you choose from our complete lineup of 96+ configurations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-8">
            <a 
              href="tel:1-844-888-7732"
              className="bg-tigon-blue text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-lg sm:text-xl hover:bg-blue-700 transition-colors flex items-center w-full sm:w-auto justify-center min-h-[64px]"
              data-testid="button-final-cta"
            >
              <Phone className="h-5 w-5 sm:h-6 sm:w-6 mr-2 sm:mr-3 flex-shrink-0" />
              <div className="text-left">
                <div className="text-base sm:text-lg">Call Battery Experts</div>
                <div className="text-sm sm:text-base font-normal">1-844-888-7732</div>
              </div>
            </a>
            
            <div className="text-gray-600 text-center sm:text-left">
              <div className="text-base sm:text-lg font-semibold">Monday - Saturday</div>
              <div className="text-sm sm:text-base">8AM - 5PM EST</div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-tigon-green">96+</div>
              <div className="text-gray-600">Battery Configurations</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-tigon-green">10,000+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-tigon-green">24/7</div>
              <div className="text-gray-600">Online Shopping</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-tigon-green">Fast</div>
              <div className="text-gray-600">Nationwide Shipping</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
