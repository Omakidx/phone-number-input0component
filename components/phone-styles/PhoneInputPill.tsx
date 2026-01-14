"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Search } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { countries, type Country } from "@/lib/countries";
import { formatPhoneNumber } from "@/lib/utils";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface PhoneInputPillProps {
  className?: string;
  defaultCountry?: string; // ISO code
  onChange?: (data: { country: Country; phoneNumber: string; fullNumber: string }) => void;
}

export default function PhoneInputPill({
  className,
  defaultCountry = "BR",
  onChange,
}: PhoneInputPillProps) {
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
        
      <div className="flex items-center rounded-full border-2 border-indigo-100 bg-indigo-50/50 p-1 focus-within:border-indigo-400 focus-within:bg-white transition-all duration-300 shadow-sm hover:shadow-md">
        
        {/* Country Selector (Pill) */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 pl-3 pr-3 py-2 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-transform active:scale-95"
        >
            <img
                src={`https://flagcdn.com/w40/${selectedCountry.code.toLowerCase()}.png`}
                alt={selectedCountry.name}
                className="h-5 w-5 object-cover rounded-full"
            />
          <ChevronDown className={cn("h-3 w-3 text-gray-400 transition-transform duration-200", isOpen && "rotate-180")} />
        </button>

        {/* Input */}
        <div className="flex-1 flex items-center pl-3 pr-4">
             <span className="text-gray-500 font-medium mr-2">{selectedCountry.dial_code}</span>
            <input
            type="tel"
            value={phoneNumber}
            onChange={handlePhoneChange}
            placeholder="(11) 99999-9999"
            className="w-full bg-transparent py-2 text-indigo-900 placeholder:text-indigo-200 focus:outline-none font-medium"
            />
        </div>
      </div>

       {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute left-0 top-full z-50 mt-2 w-[300px] origin-top-left rounded-2xl border-2 border-indigo-50 bg-white shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none overflow-hidden"
        >
             <div className="border-b border-indigo-50 p-3 bg-indigo-50/30">
             <div className="relative">
               <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-300" />
               <input
                 ref={searchInputRef}
                 type="text"
                 placeholder="Search country..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full rounded-full bg-white py-2 pl-9 pr-3 text-sm text-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-200"
               />
             </div>
           </div>
           <div className="max-h-[200px] overflow-auto p-2">
            {filteredCountries.map((country) => (
                 <button
                   key={country.code}
                   onClick={() => handleCountrySelect(country)}
                   className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm hover:bg-indigo-50 transition-colors"
                 >
                    <img src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`} className="h-4 w-6 object-cover rounded-full"/>
                    <span className="flex-1 text-left text-gray-700">{country.name}</span>
                    <span className="text-indigo-300 font-medium">{country.dial_code}</span>
                 </button>
             ))}
           </div>
        </div>
      )}
    </div>
  );
}
