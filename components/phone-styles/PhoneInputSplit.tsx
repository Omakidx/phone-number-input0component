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

interface PhoneInputSplitProps {
  className?: string;
  defaultCountry?: string; // ISO code
  onChange?: (data: { country: Country; phoneNumber: string; fullNumber: string }) => void;
}

export default function PhoneInputSplit({
  className,
  defaultCountry = "GB",
  onChange,
}: PhoneInputSplitProps) {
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
         <label className="block text-sm font-semibold text-gray-800 mb-1.5 uppercase tracking-wide">
            Support Line
        </label>
      <div className="flex shadow-sm rounded-md overflow-hidden border border-gray-300">
        
        {/* Country Selector (Distinct Background) */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-2.5 bg-gray-100 hover:bg-gray-200 border-r border-gray-300 transition-colors"
        >
           <img
                src={`https://flagcdn.com/w40/${selectedCountry.code.toLowerCase()}.png`}
                alt={selectedCountry.name}
                className="h-4 w-6 object-cover rounded-[2px]"
            />
          <span className="text-gray-600 text-sm font-medium">{selectedCountry.code}</span>
          <ChevronDown className={cn("h-4 w-4 text-gray-500 transition-transform duration-200", isOpen && "rotate-180")} />
        </button>

        {/* Dial Code + Input */}
        <div className="flex-1 flex items-center bg-white px-3">
             <span className="text-gray-400 select-none mr-2">{selectedCountry.dial_code}</span>
            <input
            type="tel"
            value={phoneNumber}
            onChange={handlePhoneChange}
            placeholder="7911 123456"
            className="flex-1 py-2.5 text-gray-900 placeholder:text-gray-300 focus:outline-none"
            />
        </div>
      </div>

       {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute left-0 top-full z-50 mt-1 w-[300px] origin-top-left rounded-md border border-gray-200 bg-white shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none"
        >
             <div className="border-b border-gray-100 p-2">
             <div className="relative">
               <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
               <input
                 ref={searchInputRef}
                 type="text"
                 placeholder="Search country..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full rounded-md bg-gray-50 py-1.5 pl-9 pr-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
               />
             </div>
           </div>
           <div className="max-h-[200px] overflow-auto p-1">
            {filteredCountries.map((country) => (
                 <button
                   key={country.code}
                   onClick={() => handleCountrySelect(country)}
                   className="flex w-full items-center justify-between px-3 py-2 text-sm hover:bg-gray-50 rounded-md"
                 >
                     <div className="flex items-center gap-3">
                         <img src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`} className="h-3 w-5 object-cover rounded-[1px]"/>
                         <span>{country.name}</span>
                     </div>
                    <span className="text-gray-400">{country.dial_code}</span>
                 </button>
             ))}
           </div>
        </div>
      )}
    </div>
  );
}
