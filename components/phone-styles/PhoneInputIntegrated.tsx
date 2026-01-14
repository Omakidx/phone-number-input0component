"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Search, Check } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { countries, type Country } from "@/lib/countries";
import { formatPhoneNumber } from "@/lib/utils";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface PhoneInputIntegratedProps {
  className?: string;
  defaultCountry?: string; // ISO code
  onChange?: (data: { country: Country; phoneNumber: string; fullNumber: string }) => void;
}

export default function PhoneInputIntegrated({
  className,
  defaultCountry = "US",
  onChange,
}: PhoneInputIntegratedProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country>(
    countries.find((c) => c.code === defaultCountry) || countries[0]
  );
  const [phoneNumber, setPhoneNumber] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setIsOpen(false);
    setSearchQuery("");
    const formatted = formatPhoneNumber(phoneNumber, country.code);
    setPhoneNumber(formatted);
    notifyChange(country, formatted);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value, selectedCountry.code);
    setPhoneNumber(formatted);
    notifyChange(selectedCountry, formatted);
  };

  const notifyChange = (country: Country, number: string) => {
    if (onChange) {
      onChange({
        country,
        phoneNumber: number,
        fullNumber: `${country.dial_code} ${number}`,
      });
    }
  };

  return (
    <div className={cn("relative w-full max-w-sm font-sans", className)}>
        <label className="block text-sm font-medium text-gray-700 mb-1">
            Integrated
        </label>
      <div className="relative flex items-center w-full rounded-lg border border-gray-300 bg-white shadow-sm transition-all focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 hover:border-gray-400">
        
        {/* Country Selector Trigger (Inside) */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 pl-3 pr-2 py-2.5 hover:bg-gray-50 rounded-l-lg transition-colors"
        >
          <img
            src={`https://flagcdn.com/w40/${selectedCountry.code.toLowerCase()}.png`}
            alt={selectedCountry.name}
            className="h-4 w-6 object-cover rounded-[2px]"
          />
          <ChevronDown className={cn("h-3 w-3 text-gray-400 transition-transform duration-200", isOpen && "rotate-180")} />
        </button>

        {/* Vertical Divider */}
        <div className="h-6 w-px bg-gray-200 mx-1"></div>

        {/* Dial Code */}
         <span className="text-gray-500 text-sm select-none pl-1">
            {selectedCountry.dial_code}
        </span>

        {/* Phone Number Input */}
        <input
          type="tel"
          value={phoneNumber}
          onChange={handlePhoneChange}
          placeholder=" (555) 123-4567"
          className="flex-1 min-w-0 bg-transparent py-2.5 pl-2 pr-3 text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm"
        />
      </div>

      {/* Dropdown Menu (Same logic) */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute left-0 top-full z-50 mt-1 w-[300px] origin-top-left rounded-lg border border-gray-200 bg-white shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in zoom-in-95 duration-200"
        >
           <div className="border-b border-gray-100 p-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-md bg-gray-50 py-1.5 pl-9 pr-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div className="max-h-[200px] overflow-auto p-1">
             {filteredCountries.length === 0 ? (
              <div className="py-2 text-center text-sm text-gray-500">No country found</div>
            ) : (
              filteredCountries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => handleCountrySelect(country)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-gray-50",
                    selectedCountry.code === country.code && "bg-indigo-50 text-indigo-700"
                  )}
                >
                  <div className="flex items-center gap-3">
                     <img
                        src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                        alt={country.name}
                        className="h-3 w-5 object-cover rounded-[2px]"
                    />
                    <span className="font-medium">{country.name}</span>
                  </div>
                   <span className="text-gray-400 text-xs">{country.dial_code}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
