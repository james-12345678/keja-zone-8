import Navigation from "@/components/Navigation";
import { useState } from "react";
import { MapPin, Phone, MapIcon, Plus } from "lucide-react";
import { useSearchParams } from "react-router-dom";

export default function Catalogue() {
  const [searchParams] = useSearchParams();
  const propertyType = searchParams.get("type") || "homes";
  const locations = [
    "Nairobi",
    "Eldoret",
    "Mombasa",
    "Kisumu",
    "Nakuru",
  ];

  const [activeTab, setActiveTab] = useState<"view" | "advertise">("view");
  const [selectedLocation, setSelectedLocation] = useState<string>("Nairobi");
  const [priceRange, setPriceRange] = useState<"all" | "budget" | "mid" | "premium">("all");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState<number | null>(null);

  // Mock data by property type
  const mockData: Record<string, Record<string, Array<{
    id: number;
    location: string;
    price: number;
    size: string;
    agent: string;
    phone: string;
  }>>> = {
    homes: {
      Nairobi: [
        { id: 1, location: "Westlands", price: 35000, size: "2 Bedroom", agent: "John Kariuki", phone: "0712345678" },
        { id: 2, location: "Kilimani", price: 45000, size: "3 Bedroom", agent: "Mary Njeri", phone: "0723456789" },
        { id: 3, location: "South B", price: 28000, size: "1 Bedroom", agent: "Peter Mwangi", phone: "0734567890" },
        { id: 4, location: "Langata", price: 32000, size: "2 Bedroom", agent: "Grace Omondi", phone: "0745678901" },
        { id: 5, location: "Runda", price: 55000, size: "4 Bedroom", agent: "David Kipchoge", phone: "0756789012" },
        { id: 6, location: "Airbnb", price: 25000, size: "Studio", agent: "Sarah Kipchoge", phone: "0767890123" },
      ],
      Eldoret: [
        { id: 7, location: "Town Centre", price: 18000, size: "1 Bedroom", agent: "James Kiplagat", phone: "0712345678" },
        { id: 8, location: "Kapsoya", price: 22000, size: "2 Bedroom", agent: "Ruth Kipchoge", phone: "0723456789" },
        { id: 9, location: "Langas", price: 20000, size: "2 Bedroom", agent: "Moses Kiplagat", phone: "0734567890" },
      ],
      Mombasa: [
        { id: 10, location: "Nyali", price: 32000, size: "2 Bedroom", agent: "Ali Hassan", phone: "0712345678" },
        { id: 11, location: "Tudor", price: 28000, size: "1 Bedroom", agent: "Fatima Mohamed", phone: "0723456789" },
        { id: 12, location: "Likoni", price: 20000, size: "Studio", agent: "Hussein Ali", phone: "0734567890" },
      ],
      Kisumu: [
        { id: 13, location: "Town Centre", price: 16000, size: "1 Bedroom", agent: "Otieno Kipchoge", phone: "0712345678" },
        { id: 14, location: "Milimani", price: 19000, size: "2 Bedroom", agent: "Amina Ochieng", phone: "0723456789" },
      ],
      Nakuru: [
        { id: 15, location: "Menengai", price: 21000, size: "2 Bedroom", agent: "Kevin Kipchoge", phone: "0712345678" },
        { id: 16, location: "Kenyatta Ave", price: 25000, size: "2 Bedroom", agent: "Lucy Kiplagat", phone: "0723456789" },
      ],
    },
    shops: {
      Nairobi: [
        { id: 101, location: "CBD", price: 85000, size: "500 sqft", agent: "Jane Mwangi", phone: "0712345678" },
        { id: 102, location: "Parklands", price: 72000, size: "400 sqft", agent: "Robert Kipchoge", phone: "0723456789" },
        { id: 103, location: "Westlands", price: 95000, size: "600 sqft", agent: "Alice Njoroge", phone: "0734567890" },
      ],
      Eldoret: [
        { id: 104, location: "Town Centre", price: 45000, size: "350 sqft", agent: "Samuel Kiplagat", phone: "0712345678" },
        { id: 105, location: "Kapsoya", price: 55000, size: "400 sqft", agent: "Elizabeth Kipchoge", phone: "0723456789" },
      ],
      Mombasa: [
        { id: 106, location: "Old Town", price: 65000, size: "450 sqft", agent: "Rashid Hassan", phone: "0712345678" },
        { id: 107, location: "Nyali", price: 75000, size: "500 sqft", agent: "Aisha Mohamed", phone: "0723456789" },
      ],
      Kisumu: [
        { id: 108, location: "Town Centre", price: 40000, size: "350 sqft", agent: "Benjamin Otieno", phone: "0712345678" },
      ],
      Nakuru: [
        { id: 109, location: "Town Centre", price: 50000, size: "400 sqft", agent: "Patricia Kiplagat", phone: "0712345678" },
      ],
    },
    tents: {
      Nairobi: [
        { id: 201, location: "Eastleigh", price: 12000, size: "Standard", agent: "Mohamed Ahmed", phone: "0712345678" },
        { id: 202, location: "Kamukunji", price: 10000, size: "Small", agent: "Ibrahim Hassan", phone: "0723456789" },
        { id: 203, location: "Kiamaiko", price: 15000, size: "Large", agent: "Fatuma Ibrahim", phone: "0734567890" },
      ],
      Eldoret: [
        { id: 204, location: "Langas", price: 8000, size: "Small", agent: "Hassan Kiplagat", phone: "0712345678" },
        { id: 205, location: "Kapsoya", price: 10000, size: "Standard", agent: "Zainab Ahmed", phone: "0723456789" },
      ],
      Mombasa: [
        { id: 206, location: "Majengo", price: 9000, size: "Standard", agent: "Omar Ali", phone: "0712345678" },
        { id: 207, location: "Likoni", price: 7500, size: "Small", agent: "Halima Abdi", phone: "0723456789" },
      ],
      Kisumu: [
        { id: 208, location: "Omariana", price: 8000, size: "Standard", agent: "Kamau Otieno", phone: "0712345678" },
      ],
      Nakuru: [
        { id: 209, location: "Bondeni", price: 9000, size: "Standard", agent: "Wanjiru Kiplagat", phone: "0712345678" },
      ],
    },
  };

  const mockHouses = mockData[propertyType as keyof typeof mockData] || mockData.homes;

  const filteredHouses = mockHouses[selectedLocation] || [];

  const filterByPrice = (houses: typeof filteredHouses) => {
    if (priceRange === "budget") return houses.filter((h) => h.price < 20000);
    if (priceRange === "mid") return houses.filter((h) => h.price >= 20000 && h.price < 35000);
    if (priceRange === "premium") return houses.filter((h) => h.price >= 35000);
    return houses;
  };

  const displayedHouses = filterByPrice(filteredHouses);

  const handleViewDetails = (houseId: number) => {
    setSelectedHouse(houseId);
    setShowPaymentModal(true);
  };

  return (
    <>
      <Navigation />

      {/* Header */}
      <div className="bg-gradient-to-br from-gray-100/50 to-gold-light/10 py-12 border-b border-gold-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-3">
            {propertyType === "homes" ? "Houses" : propertyType === "shops" ? "Shops" : "Tents"}
          </h1>
          <p className="text-gray-700">
            {propertyType === "homes" && "Find your perfect home"}
            {propertyType === "shops" && "Find your perfect shop space"}
            {propertyType === "tents" && "Find your perfect tent space"}
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab("view")}
              className={`py-4 px-2 font-semibold border-b-2 transition-colors ${
                activeTab === "view"
                  ? "border-gold-dark text-gold-dark"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              View Houses
            </button>
            <button
              onClick={() => setActiveTab("advertise")}
              className={`py-4 px-2 font-semibold border-b-2 transition-colors ${
                activeTab === "advertise"
                  ? "border-gold-dark text-gold-dark"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              Advertise Your House
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === "view" ? (
          <div>
            {/* Search Filters */}
            <div className="mb-8 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-black mb-3">
                  Location
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {locations.map((location) => (
                    <button
                      key={location}
                      onClick={() => setSelectedLocation(location)}
                      className={`py-3 px-4 rounded-lg font-medium transition-colors ${
                        selectedLocation === location
                          ? "bg-gold-dark text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-black mb-3">
                  Rent Rate Per Month
                </label>
                <div className="flex flex-wrap gap-3">
                  {[
                    { value: "all", label: "All Prices" },
                    { value: "budget", label: "Below KES 20K" },
                    { value: "mid", label: "KES 20K - 35K" },
                    { value: "premium", label: "Above KES 35K" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setPriceRange(option.value as any)}
                      className={`py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                        priceRange === option.value
                          ? "bg-black text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Houses Grid */}
            {displayedHouses.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedHouses.map((house) => (
                  <div
                    key={house.id}
                    className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="h-48 overflow-hidden bg-gray-200">
                      <img
                        src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=400&fit=crop"
                        alt={house.size}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-6 text-center">
                      <div className="mb-3">
                        <h3 className="font-bold text-lg text-black">
                          KES {house.price.toLocaleString()}/mo
                        </h3>
                        <div className="flex items-center justify-center gap-1 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          {house.location}
                        </div>
                      </div>

                      <div className="mb-4 space-y-2 text-sm">
                        <p className="text-gray-700">
                          <span className="font-semibold">Agent:</span>{" "}
                          {house.agent}
                        </p>
                        {selectedHouse === house.id ? (
                          <div className="flex items-center justify-center gap-2 text-gray-700">
                            <Phone className="w-4 h-4 text-gold-dark" />
                            {house.phone}
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-2 text-gray-500 text-xs">
                            <Phone className="w-4 h-4" />
                            Pay to view contact
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleViewDetails(house.id)}
                          className="flex-1 bg-gold-dark hover:bg-gold-dark/90 text-white font-medium text-sm py-1.5 px-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                        >
                          <MapIcon className="w-3 h-3" />
                          View Map
                        </button>
                        <button
                          onClick={() => handleViewDetails(house.id)}
                          className="flex-1 bg-jungle-dark hover:bg-jungle-dark/90 text-white font-medium text-sm py-1.5 px-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                        >
                          <Phone className="w-3 h-3" />
                          Contact
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  No properties found in this category
                </p>
              </div>
            )}
          </div>
        ) : (
          // Advertise Tab
          <div className="max-w-2xl">
            <div className="bg-gradient-to-br from-gold-light/20 to-jungle-light/20 p-8 rounded-lg border border-gold-light">
              <h2 className="text-2xl font-bold text-black mb-6">
                Advertise Your House
              </h2>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-black mb-2">
                    Location
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-dark">
                    <option>Select a location</option>
                    {locations.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-black mb-2">
                    House Size / Bedrooms
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 2 Bedroom, Studio"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-dark"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-black mb-2">
                    Your Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="0700000000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-dark"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-black mb-2">
                    Verification Code
                  </label>
                  <input
                    type="text"
                    placeholder="Enter the code issued after property verification"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-dark"
                  />
                  <p className="text-xs text-gray-600 mt-2">
                    This code is issued after we verify your property is real
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black hover:bg-black/90 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Submit Property
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-gold-light/50">
                <h3 className="font-semibold text-black mb-4">
                  How it works:
                </h3>
                <ol className="space-y-3 text-sm text-gray-700">
                  <li className="flex gap-3">
                    <span className="font-bold text-gold-dark">1.</span>
                    <span>Our team visits and verifies your property</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-gold-dark">2.</span>
                    <span>You receive a unique verification code</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-gold-dark">3.</span>
                    <span>Your property is listed on our platform</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-gold-dark">4.</span>
                    <span>Start connecting with interested tenants</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-sm w-full p-8 text-center">
            <h3 className="text-2xl font-bold text-black mb-2">
              View Full Details
            </h3>
            <p className="text-gray-600 mb-6">
              Pay KES 100 to view the Google Map location and caretaker contact
              information for this property.
            </p>

            <div className="bg-gold-light/20 p-4 rounded-lg mb-6 border border-gold-light">
              <div className="text-center">
                <div className="text-4xl mb-2">💳</div>
                <p className="font-semibold text-black">KES 100</p>
                <p className="text-sm text-gray-600">View Details</p>
              </div>
            </div>

            <button className="w-full bg-gold-dark hover:bg-gold-dark/90 text-white font-semibold py-3 rounded-lg transition-colors mb-3">
              Pay & View Details
            </button>

            <button
              onClick={() => setShowPaymentModal(false)}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 md:py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
          <p>&copy; 2026 kejazone. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
