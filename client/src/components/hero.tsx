import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Search, CheckCircle, Battery, Truck, Zap, Shield } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative text-white py-12 sm:py-16 lg:py-24 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/hero-background.jpg)'
        }}
      />
      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      {/* Content */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-4 sm:mb-6">
              Premium <span className="text-tigon-green">Low Speed Vehicle Batteries</span> for LSV, Golf Carts & More
            </h1>
            <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 text-blue-100">
              Low Speed Vehicle Batteries specializes in premium LSV Batteries, Golf Cart Batteries, NEV & MSV battery solutions. 
              Choose from 96+ professional-grade low speed vehicle battery configurations with expert support.
            </p>
            <div className="flex flex-col gap-3 sm:gap-4">
              <Link href="/battery-selector">
                <Button 
                  size="lg" 
                  className="bg-tigon-blue text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg hover:bg-blue-700 w-full min-h-[48px] sm:min-h-[56px]"
                  data-testid="button-battery-selector"
                >
                  <Search className="h-5 w-5 mr-2 flex-shrink-0" />
                  <span>Find Your Perfect Battery</span>
                </Button>
              </Link>
              <a 
                href="tel:1-844-888-7732"
                className="bg-white text-tigon-red px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-gray-100 transition-colors flex items-center justify-center border-2 border-white w-full min-h-[48px] sm:min-h-[56px]"
                data-testid="button-hero-call"
              >
                <Phone className="h-5 w-5 mr-2 flex-shrink-0" />
                <span>Speak To An Expert</span>
              </a>
            </div>
            <div className="mt-4 sm:mt-6 flex items-center text-blue-100 text-sm sm:text-base">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 mr-2 flex-shrink-0" />
              <span className="text-sm sm:text-base">Free Expert Consultation • Trusted by 10,000+ Customers</span>
            </div>
          </div>
          <div className="lg:text-right hidden lg:block">
            <div className="bg-white/10 p-6 lg:p-8 rounded-2xl backdrop-blur-sm text-center">
              <div className="bg-white/20 p-8 lg:p-12 rounded-xl">
                <div className="grid grid-cols-2 gap-4 lg:gap-6">
                  <div className="bg-tigon-red/20 p-3 lg:p-4 rounded-lg">
                    <Battery className="h-8 w-8 lg:h-12 lg:w-12 text-tigon-red mx-auto mb-2" />
                    <div className="text-white font-semibold text-sm lg:text-base">Golf Cart</div>
                  </div>
                  <div className="bg-tigon-blue/20 p-3 lg:p-4 rounded-lg">
                    <Truck className="h-8 w-8 lg:h-12 lg:w-12 text-tigon-blue mx-auto mb-2" />
                    <div className="text-white font-semibold text-sm lg:text-base">LSV/NEV</div>
                  </div>
                  <div className="bg-tigon-red/20 p-3 lg:p-4 rounded-lg">
                    <Zap className="h-8 w-8 lg:h-12 lg:w-12 text-tigon-red mx-auto mb-2" />
                    <div className="text-white font-semibold text-sm lg:text-base">Lithium</div>
                  </div>
                  <div className="bg-blue-400/20 p-3 lg:p-4 rounded-lg">
                    <Shield className="h-8 w-8 lg:h-12 lg:w-12 text-blue-300 mx-auto mb-2" />
                    <div className="text-white font-semibold text-sm lg:text-base">AGM/Gel</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <div className="text-tigon-green font-semibold text-base lg:text-lg">96+ Battery Configurations Available</div>
                <div className="text-blue-100 text-xs lg:text-sm">6V • 8V • 12V | Flooded • AGM • Gel • Lithium</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
