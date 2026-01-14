import PhoneNumberInput from "@/components/phone-styles/PhoneNumberInput";
import PhoneNumberInputFlat from "@/components/phone-styles/PhoneNumberInputFlat";
import PhoneInputIntegrated from "@/components/phone-styles/PhoneInputIntegrated";
import PhoneInputFloatingLabel from "@/components/phone-styles/PhoneInputFloatingLabel";
import PhoneInputSplit from "@/components/phone-styles/PhoneInputSplit";
import PhoneInputUnderline from "@/components/phone-styles/PhoneInputUnderline";
import PhoneInputPill from "@/components/phone-styles/PhoneInputPill";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-[family-name:var(--font-geist-sans)]">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center">
             <h1 className="text-3xl font-bold text-gray-900">Phone Input Styles</h1>
             <p className="mt-2 text-gray-600">A collection of different layouts for the same component logic.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            
            {/* 1. Default */}
            <div className="space-y-4">
                 <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-2">01. Standard</h2>
                <PhoneNumberInput defaultCountry="US" />
            </div>

             {/* 2. Flat Dark */}
            <div className="space-y-4">
                 <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-2">02. Dark Flat</h2>
                 <div className="bg-black p-6 rounded-xl">
                    <PhoneNumberInputFlat defaultCountry="CA" />
                 </div>
            </div>

            {/* 3. Integrated */}
            <div className="space-y-4">
                 <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-2">03. Integrated</h2>
                <PhoneInputIntegrated defaultCountry="DE" />
            </div>

             {/* 4. Floating Label */}
            <div className="space-y-4">
                 <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-2">04. Floating Label</h2>
                <PhoneInputFloatingLabel defaultCountry="FR" />
            </div>

             {/* 5. Split */}
            <div className="space-y-4">
                 <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-2">05. Split Background</h2>
                <PhoneInputSplit defaultCountry="GB" />
            </div>

             {/* 6. Underline */}
            <div className="space-y-4">
                 <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-2">06. Minimal Underline</h2>
                <PhoneInputUnderline defaultCountry="JP" />
            </div>

             {/* 7. Pill */}
            <div className="space-y-4 md:col-span-2 flex flex-col items-center">
                 <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-2 w-full max-w-sm text-left">07. Modern Pill</h2>
                <div className="mt-4">
                     <PhoneInputPill defaultCountry="BR" />
                </div>
            </div>

        </div>

        <div className="text-center text-sm text-gray-400 pt-12 border-t border-gray-200">
            Check console for `onChange` events.
        </div>
      </div>
    </div>
  );
}

