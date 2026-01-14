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

interface PhoneNumberInputFlatProps {
  className?: string;
  defaultCountry?: string; // ISO code
  onChange?: (data: { country: Country; phoneNumber: string; fullNumber: string }) => void;
}

export default function PhoneNumberInputFlat({
  className,
  defaultCountry = "CA",
  onChange,
}: PhoneNumberInputFlatProps) {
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
    // Re-format existing number with new country code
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
      <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">
        Phone
      </label>
      <div className="flex items-center">
        {/* Country Selector Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 rounded-l-lg border border-r-0 border-gray-700 bg-[#121212] px-3 py-2.5 text-white hover:bg-[#1a1a1a] focus:outline-none transition-colors h-[42px]"
        >
          <img
            src={`https://flagcdn.com/w40/${selectedCountry.code.toLowerCase()}.png`}
            alt={selectedCountry.name}
            className="h-4 w-6 object-cover rounded-[2px]"
          />
          <ChevronDown className={cn("h-3 w-3 text-gray-400 transition-transform duration-200", isOpen && "rotate-180")} />
        </button>

        {/* Dial Code Display (Static part of input) */}
        <div className="flex items-center border-y border-gray-700 bg-[#121212] py-2.5 pl-2 text-gray-400 h-[42px]">
          <span>{selectedCountry.dial_code}</span>
        </div>

        {/* Phone Number Input */}
        <input
          type="tel"
          value={phoneNumber}
          onChange={handlePhoneChange}
          className="flex-1 rounded-r-lg border border-l-0 border-gray-700 bg-[#121212] py-2.5 px-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all h-[42px]"
        />
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute left-0 top-full z-50 mt-2 w-[300px] origin-top-left rounded-xl border border-gray-800 bg-[#121212] shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in zoom-in-95 duration-200 overflow-hidden"
        >
          {/* Search Input */}
          <div className="border-b border-gray-800 p-2 bg-[#121212]">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg bg-[#1a1a1a] py-2 pl-9 pr-2 text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Country List */}
          <div className="max-h-[250px] overflow-auto p-1 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
            {filteredCountries.length === 0 ? (
              <div className="py-3 text-center text-sm text-gray-500">No country found</div>
            ) : (
              filteredCountries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => handleCountrySelect(country)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-[#1f1f1f]",
                    selectedCountry.code === country.code && "bg-blue-600 text-white hover:bg-blue-700"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <img
                        src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                        alt={country.name}
                        className="h-3 w-5 object-cover rounded-[2px]"
                    />
                    <span className={cn("font-medium", selectedCountry.code === country.code ? "text-white" : "text-gray-300")}>
                        {country.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn("text-xs", selectedCountry.code === country.code ? "text-blue-200" : "text-gray-500")}>
                        {country.dial_code}
                    </span>
                    {selectedCountry.code === country.code && (
                        <Check className="h-4 w-4 text-white" />
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
