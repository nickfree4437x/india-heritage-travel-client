
"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneInput } from "react-international-phone";
import { toast } from "react-hot-toast";

import "react-international-phone/style.css";

const WEB3FORMS_ACCESS_KEY = "beba9cfb-41b3-4f02-a48c-910cf1400a22";

// Popup repeat intervals after dismissal
const POPUP_REPEAT_DELAYS = [
  20_000,
  30_000,
  45_000,
  60_000,
  90_000,
];

export default function LeadCapturePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const dismissalCount = useRef(0);

  // Browser setTimeout returns a number
  const repeatTimer = useRef<number | null>(null);

  // ============================================
  // POPUP TRIGGER - FIRST SHOW AFTER 10 SECONDS
  // ============================================
  useEffect(() => {
    try {
      if (
        localStorage.getItem("iht_lead_popup_submitted") === "true"
      ) {
        return;
      }
    } catch {}

    const initialTimer = window.setTimeout(() => {
      setIsOpen(true);
    }, 10_000);

    return () => {
      window.clearTimeout(initialTimer);

      if (repeatTimer.current !== null) {
        window.clearTimeout(repeatTimer.current);
      }
    };
  }, []);

  // ============================================
  // CLOSE POPUP + SCHEDULE NEXT DISPLAY
  // ============================================
  const handleClose = () => {
    if (isSubmitting || isSuccess) return;

    setIsOpen(false);

    if (repeatTimer.current !== null) {
      window.clearTimeout(repeatTimer.current);
    }

    const delayIndex = Math.min(
      dismissalCount.current,
      POPUP_REPEAT_DELAYS.length - 1
    );

    const nextDelay = POPUP_REPEAT_DELAYS[delayIndex];

    dismissalCount.current += 1;

    repeatTimer.current = window.setTimeout(() => {
      try {
        if (
          localStorage.getItem("iht_lead_popup_submitted") === "true"
        ) {
          return;
        }
      } catch {}

      setIsOpen(true);
    }, nextDelay);
  };

  // ============================================
  // BODY SCROLL LOCK + ESCAPE
  // ============================================
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, isSubmitting, isSuccess]);

  // ============================================
  // FORM SUBMISSION - WEB3FORMS
  // ============================================
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isSubmitting || isSuccess) return;

    if (
      WEB3FORMS_ACCESS_KEY ===
      "beba9cfb-41b3-4f02-a48c-910cf1400a22"
    ) {
      toast.error("Please configure the Web3Forms Access Key.");
      return;
    }

    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const toastId = toast.loading("Submitting your details...");

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,

      subject: "New Website Lead - India Heritage Travel",

      from_name: "India Heritage Travel Website",

      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),

      phone: phone || "Not provided",

      marketing_consent:
        formData.get("marketingConsent") === "on"
          ? "Yes"
          : "No",

      visited_page: window.location.href,

      submission_date: new Date().toISOString(),

      botcheck: "",
    };

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit your enquiry."
        );
      }

      setIsSuccess(true);

      try {
        localStorage.setItem(
          "iht_lead_popup_submitted",
          "true"
        );
      } catch {}

      if (repeatTimer.current !== null) {
        window.clearTimeout(repeatTimer.current);
        repeatTimer.current = null;
      }

      toast.success(
        "Thank you! Our travel team will contact you soon.",
        {
          id: toastId,
          duration: 5000,
        }
      );

      form.reset();
      setPhone("");

    } catch (error) {
      console.error("IHT Lead Submission Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
        {
          id: toastId,
          duration: 5000,
        }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#17130F]/65 px-4 py-5 backdrop-blur-[5px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-popup-title"
        className="relative max-h-[90dvh] w-full max-w-[430px] overflow-y-auto rounded-2xl border border-[#E5D8C6] bg-[#F8F4ED] px-6 py-7 shadow-[0_25px_80px_rgba(0,0,0,0.25)] sm:px-8 sm:py-8"
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close popup"
          disabled={isSubmitting || isSuccess}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#E8DFD2] bg-white text-[#554632] hover:bg-[#F1E8DC] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* BRAND LABEL */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DDC9AA] bg-[#EFE4D3] px-3.5 py-1.5">
          <span className="text-[10px] uppercase tracking-[1.35px] text-[#80633C]">
            Plan Your Journey
          </span>
        </div>

        {/* HEADING */}
        <h2
          id="lead-popup-title"
          className="mb-2 pr-5 font-[var(--font-playfair)] text-[22px] font-semibold leading-[1.2] tracking-[-0.5px] text-[#30271F] sm:text-[25px]"
        >
          Your Journey Through India's Heritage Starts Here
        </h2>

        <p className="mb-5 max-w-[450px] font-light text-[12px] md:text-[13.5px] leading-relaxed text-[#817568]">
          Experience India's rich heritage and vibrant culture through a personalized journey crafted by 
          our travel experts.
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-3.5">

          {/* FULL NAME */}
          <div>

            <input
              id="iht-lead-name"
              type="text"
              name="name"
              placeholder="Enter your full name"
              autoComplete="name"
              required
              disabled={isSubmitting || isSuccess}
              className="h-[48px] w-full rounded-[9px] border border-[#E7DED1] bg-white px-4 text-[13px] font-light text-[#30271F] outline-none transition-all placeholder:text-[#AAA196] hover:border-[#CDBA9D] focus:border-[#A78350] disabled:opacity-60"
            />
          </div>

          {/* EMAIL */}
          <div>

            <input
              id="iht-lead-email"
              type="email"
              name="email"
              placeholder="Enter your email address"
              autoComplete="email"
              required
              disabled={isSubmitting || isSuccess}
              className="h-[48px] w-full rounded-[9px] border border-[#E7DED1] bg-white px-4 text-[13px] font-light text-[#30271F] outline-none transition-all placeholder:text-[#AAA196] hover:border-[#CDBA9D] focus:border-[#A78350] disabled:opacity-60"
            />
          </div>

          {/* INTERNATIONAL PHONE */}
          <div>

            <div className="iht-phone-input w-full">
              <PhoneInput
                defaultCountry="in"
                value={phone}
                onChange={setPhone}
                disabled={isSubmitting || isSuccess}
                placeholder="Enter phone number"
                inputProps={{
                  name: "phone",
                  autoComplete: "tel",
                  "aria-label": "Phone number",
                }}
                className="!w-full"
                style={{
                  width: "100%",
                  height: "48px",
                  border: "1px solid #E7DED1",
                  borderRadius: "9px",
                  backgroundColor: "#FFFFFF",
                  ["--react-international-phone-height" as string]: "48px",
                  ["--react-international-phone-background-color" as string]: "#FFFFFF",
                  ["--react-international-phone-text-color" as string]: "#30271F",
                  ["--react-international-phone-font-size" as string]: "12px",
                  ["--react-international-phone-border-color" as string]: "transparent",
                  ["--react-international-phone-border-radius" as string]: "9px",
                }}
                inputClassName="!h-[46px] !w-full !border-0 !bg-transparent !px-3 !text-[12px] !text-[#30271F] !shadow-none !outline-none"
              />
            </div>
          </div>

          {/* MARKETING CONSENT */}
          <label className="flex cursor-pointer items-start gap-2 pt-1 text-[10px] leading-[17px] text-[#2c2c2c]">
            <input
              type="checkbox"
              name="marketingConsent"
              disabled={isSubmitting || isSuccess}
              className="mt-0.5 h-3.5 w-3.5 shrink-0 cursor-pointer accent-[#A78350]"
            />

            <span>
              Send me travel inspiration and exclusive offers from India Heritage Travel.
            </span>
          </label>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={isSubmitting || isSuccess}
            className="group flex h-[45px] w-full items-center justify-center font-light gap-2 rounded-[9px] bg-[#A78350] px-4 text-[13px] tracking-[1px] text-white shadow-[0_4px_12px_rgba(167,131,80,0.18)] transition-all hover:bg-[#8E6D41] hover:shadow-[0_7px_18px_rgba(167,131,80,0.25)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full font-light border-2 border-white/40 border-t-white" />
                Submitting...
              </>
            ) : isSuccess ? (
              "Submitted Successfully"
            ) : (
              <>
                Plan My Journey

                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </>
            )}
          </button>

          {/* PRIVACY POLICY */}
          <p className="pt-1 text-center font-light text-[11px] md:text-[12px] leading-[17px] text-[#2c2c2c]">
            By submitting, you agree to our{" "}
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className=" text-[#8E6D41] underline underline-offset-2 transition hover:text-[#554632]"
            >
              Privacy Policy
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  );
}
