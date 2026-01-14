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

interface PhoneNumberInputProps {
  className?: string;
  defaultCountry?: string; // ISO code
  onChange?: (data: { country: Country; phoneNumber: string; fullNumber: string }) => void;
}

export default function PhoneNumberInput({
  className,
  defaultCountry = "US",
  onChange,
}: PhoneNumberInputProps) {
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
    <div className={cn("relative w-full max-w-sm font-sans text-sm", className)}>
      <div className="flex items-center space-x-2">
        {/* Country Selector Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between space-x-1 rounded-md border border-gray-200 bg-white px-3 py-2.5 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-all duration-200 w-[80px]"
        >
          <img
            src={`https://flagcdn.com/w40/${selectedCountry.code.toLowerCase()}.png`}
            alt={selectedCountry.name}
            className="h-4 w-6 object-cover rounded-[2px]"
          />
          <ChevronDown className={cn("h-4 w-4 text-gray-500 transition-transform duration-200", isOpen && "rotate-180")} />
        </button>

        {/* Phone Number Input */}
        <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 select-none">
                {selectedCountry.dial_code}
            </span>
          <input
            type="tel"
            value={phoneNumber}
            onChange={handlePhoneChange}
            placeholder="(000) 000-0000"
            className="w-full rounded-md border border-gray-200 bg-white py-2.5 pl-14 pr-3 shadow-sm placeholder:text-gray-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-all duration-200"
          />
        </div>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute left-0 top-full z-50 mt-2 w-[300px] origin-top-left rounded-md border border-gray-100 bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in zoom-in-95 duration-200"
        >
          {/* Search Input */}
          <div className="border-b border-gray-100 p-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-sm bg-gray-50 py-1.5 pl-9 pr-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Country List */}
          <div className="max-h-[250px] overflow-auto p-1 scrollbar-thin scrollbar-thumb-gray-200">
            {filteredCountries.length === 0 ? (
              <div className="py-2 text-center text-gray-500">No country found</div>
            ) : (
              filteredCountries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => handleCountrySelect(country)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-sm px-3 py-2 text-left text-sm transition-colors hover:bg-gray-100",
                    selectedCountry.code === country.code && "bg-blue-50 text-blue-700"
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
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">{country.dial_code}</span>
                    {selectedCountry.code === country.code && (
                        <Check className="h-4 w-4 text-blue-600" />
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
