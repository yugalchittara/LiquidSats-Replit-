import { Compass } from "lucide-react";

export default function ExplorePage() {
  return (
    <div className="fade-in">
      <div className="text-center py-20">
        <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
          <Compass className="w-12 h-12 text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4" data-testid="text-explore-title">Explore DeFi Opportunities</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover new ways to maximize your crypto returns. This section will feature advanced trading strategies, 
          yield farming opportunities, and market analytics.
        </p>
        <div className="mt-8">
          <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm" data-testid="badge-coming-soon">Coming Soon</span>
        </div>
      </div>
    </div>
  );
}
