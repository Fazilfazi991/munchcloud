"use client";

import { useState } from "react";
import { compactContactFields, enquiryTypes, leadFormFields } from "@/data/forms";
import { EnquiryForm } from "./EnquiryForm";

export function ContactTabs() {
  const [active, setActive] = useState(enquiryTypes[0]);
  const fields = active === "Launch a Food Brand" || active === "Franchise Enquiry" ? leadFormFields : compactContactFields;

  return (
    <div>
      <div className="hide-scrollbar mb-6 flex gap-3 overflow-x-auto">
        {enquiryTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setActive(type)}
            className={`shrink-0 rounded-full px-5 py-3 text-sm font-extrabold ${active === type ? "bg-primary text-white" : "bg-white text-near-black"}`}
          >
            {type}
          </button>
        ))}
      </div>
      <EnquiryForm fields={fields} enquiryType={active} sourcePage="contact" submitLabel="Send Message" />
    </div>
  );
}
