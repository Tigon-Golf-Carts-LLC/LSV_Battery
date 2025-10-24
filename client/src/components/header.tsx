import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Menu, Phone, Battery } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import ShoppingCartComponent from "./shopping-cart";

export default function Header() {
  const [location] = useLocation();
  const { openCart, itemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Products", href: "/products" },
    { name: "Battery Guide", href: "/battery-guide" },
    { name: "Battery Selector", href: "/battery-selector" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-tigon-red text-white py-2 sm:py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center text-xs sm:text-sm">
            <span className="hidden sm:inline mr-2">Expert Battery Support:</span>
            <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
            <a 
              href="tel:1-844-888-7732" 
              className="font-semibold hover:text-tigon-green transition-colors"
            >
              1-844-888-7732
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 sm:py-4">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center cursor-pointer">
                <img 
                  src="/attached_assets/tigon-logo.png" 
                  alt="Low Speed Vehicle Batteries Logo" 
                  className="h-10 sm:h-12 lg:h-16 w-auto mr-2 sm:mr-3"
                />
                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-tigon-green">
                  LSV <span className="text-gray-900">Batteries</span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => (
                <Link key={item.name} href={item.href}>
                  <span className={`text-gray-700 hover:text-tigon-red font-medium transition-colors cursor-pointer ${
                    location === item.href ? "text-tigon-red" : ""
                  }`}>
                    {item.name}
                  </span>
                </Link>
              ))}
            </nav>

            {/* Header CTA & Cart */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <a 
                href="tel:1-844-888-7732" 
                className="hidden lg:flex bg-tigon-blue text-white px-3 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors items-center text-sm"
              >
                <Phone className="h-4 w-4 mr-2" />
                1-844-888-7732
              </a>
              
              <Button
                variant="ghost"
                onClick={openCart}
                className="relative p-2 text-gray-600 hover:text-tigon-red min-w-[44px] min-h-[44px]"
                data-testid="button-cart"
              >
                <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs bg-tigon-blue">
                    {itemCount}
                  </Badge>
                )}
              </Button>
              
              {/* Mobile menu button */}
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="md:hidden p-2 min-w-[44px] min-h-[44px]"
                    data-testid="button-menu"
                  >
                    <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full sm:w-80">
                  <div className="flex flex-col space-y-4 mt-8">
                    {navigation.map((item) => (
                      <Link key={item.name} href={item.href}>
                        <span 
                          className="block px-4 py-3 text-lg font-medium text-gray-700 hover:text-tigon-red cursor-pointer min-h-[48px] flex items-center"
                          onClick={() => setIsMobileMenuOpen(false)}
                          data-testid={`link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {item.name}
                        </span>
                      </Link>
                    ))}
                    <div className="border-t pt-4">
                      <a 
                        href="tel:1-844-888-7732" 
                        className="flex items-center justify-center bg-tigon-blue text-white px-4 py-4 rounded-lg font-semibold text-base min-h-[56px]"
                        data-testid="button-call-mobile"
                      >
                        <Phone className="h-5 w-5 mr-2 flex-shrink-0" />
                        <span className="text-center">Call: 1-844-888-7732</span>
                      </a>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <ShoppingCartComponent />
    </>
  );
}
