import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Cart } from "@/features/products/components/Cart";
import { useState } from "react";
import { useAppStore } from "@/store/appStore";

const categories = [
  { name: "Electronics", value: "electronics" },
  { name: "Jewelery", value: "jewelery" },
  { name: "Men's Clothing", value: "men's clothing" },
  { name: "Women's Clothing", value: "women's clothing" },
];

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { currentCategory, setCategory, clearCategory } = useAppStore();

  const handleCategoryClick = (categoryValue: string) => {
    if (currentCategory === categoryValue) {
      navigate({ to: "/", search: { category: undefined } });
      clearCategory();
    } else {
      navigate({ to: "/", search: { category: categoryValue } });
      setCategory(categoryValue);
    }
    setIsMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    clearCategory();
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          <Link
            to="/"
            search={{ category: undefined }}
            className="flex items-center space-x-3"
            onClick={handleLogoClick}
          >
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-black to-secondary flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="font-bold text-2xl text-gray-900">Store</span>
          </Link>

          <nav className="hidden lg:flex items-center space-x-8">
            {categories.map((category) => {
              const isActive = currentCategory === category.value;
              return (
                <button
                  key={category.name}
                  onClick={() => handleCategoryClick(category.value)}
                  className={`text-gray-700 font-medium relative group bg-transparent border-none cursor-pointer ${
                    isActive ? "text-secondary font-semibold" : ""
                  }`}
                >
                  {category.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-secondary transition-all duration-200 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </button>
              );
            })}
          </nav>
          <Cart />
          {/* Mobile Menu */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {categories.map((category) => {
                const isActive = currentCategory === category.value;
                return (
                  <button
                    key={category.name}
                    onClick={() => handleCategoryClick(category.value)}
                    className={`block w-full text-left px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 bg-transparent border-none cursor-pointer ${
                      isActive
                        ? "text-secondary bg-secondary/10 font-semibold"
                        : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
