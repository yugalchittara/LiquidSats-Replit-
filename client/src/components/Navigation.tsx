import { Link, useLocation } from "wouter";
import { Wallet } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();
  
  const isActive = (path: string) => {
    if (path === "/earn") return location === "/" || location === "/earn";
    return location === path;
  };

  const navButtonClass = (path: string) =>
    `px-4 py-2 font-medium transition-colors duration-200 ${
      isActive(path)
        ? "text-primary-orange border-b-2 border-primary-orange"
        : "text-gray-600 hover:text-gray-800"
    }`;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" data-testid="link-logo">
            <div className="flex items-center space-x-3 cursor-pointer">
              <div className="w-8 h-8 bg-primary-orange rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-xl font-semibold text-gray-800">LiquidSats</span>
            </div>
          </Link>
          
          {/* Main Navigation */}
          <div className="flex items-center space-x-8">
            <Link href="/earn" data-testid="link-earn">
              <span className={navButtonClass("/earn")}>Earn</span>
            </Link>
            <Link href="/borrow" data-testid="link-borrow">
              <span className={navButtonClass("/borrow")}>Borrow</span>
            </Link>
            <Link href="/explore" data-testid="link-explore">
              <span className={navButtonClass("/explore")}>Explore</span>
            </Link>
          </div>
          
          {/* Connect Wallet Button */}
          <button 
            className="bg-primary-orange hover:bg-primary-orange-dark text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 btn-hover"
            data-testid="button-connect-wallet"
          >
            <Wallet className="w-4 h-4" />
            <span>Connect Wallet</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
