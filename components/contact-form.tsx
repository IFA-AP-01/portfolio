"use client";

import {
  GoogleReCaptchaProvider,
  useGoogleReCaptcha,
} from "react-google-recaptcha-v3";
import SubmitBtn from "./submit-btn";
import toast from "react-hot-toast";
import { sendEmail } from "@/actions/sendEmail";
import React, { useState, useTransition, useRef } from "react";
import { useLocale } from "@/context/locale-context";

const labelClasses = "mb-1.5 block text-[14px] font-medium text-ink";

const inputClasses =
  "w-full rounded-[12px] border border-transparent bg-canvas px-3.5 py-3 text-[15px] text-ink placeholder:text-ink/40 outline-none transition-colors duration-150 ease-out focus:border-accent-orange disabled:opacity-60";

const ContactForm = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [isPending, startTransition] = useTransition();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { dictionary } = useLocale();
  const formCopy = dictionary.contact.form;
  const isLoading = isPending || isSubmitting;

  const mapServerError = (error: string) => {
    switch (error) {
      case "INVALID_EMAIL":
        return formCopy.invalidEmail;
      case "INVALID_MESSAGE":
        return formCopy.invalidMessage;
      case "INVALID_RECAPTCHA":
        return formCopy.invalidRecaptcha;
      default:
        return error;
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    if (!formRef.current) return;
    const formData = new FormData(formRef.current);
    try {
      await verifyAndSendEmail(formData);
    } catch (error) {
      toast.error(formCopy.submissionError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const verifyAndSendEmail = async (formData: FormData) => {
    if (!executeRecaptcha) {
      toast.error(formCopy.recaptchaError);
      return;
    }
    const token = await executeRecaptcha();
    formData.append("recaptchaToken", token);
    startTransition(async () => {
      const { error } = await sendEmail(formData);
      if (error) {
        toast.error(mapServerError(error));
      } else {
        toast.success(formCopy.submissionSuccess);
        formRef.current?.reset();
      }
    });
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit} ref={formRef}>
      <div>
        <label htmlFor="message" className={labelClasses}>
          {formCopy.messageLabel} <span className="text-accent-orange">*</span>
        </label>
        <textarea
          id="message"
          className={`${inputClasses} h-40 resize-none`}
          name="message"
          placeholder={formCopy.messagePlaceholder}
          required
          maxLength={5000}
          disabled={isLoading}
        />
      </div>
      <div>
        <label htmlFor="senderEmail" className={labelClasses}>
          {formCopy.emailLabel} <span className="text-accent-orange">*</span>
        </label>
        <input
          id="senderEmail"
          className={inputClasses}
          name="senderEmail"
          type="email"
          required
          maxLength={500}
          placeholder={formCopy.emailPlaceholder}
          disabled={isLoading}
        />
      </div>
      <SubmitBtn pending={isLoading} label={formCopy.submitButton} />
    </form>
  );
};

const ContactSection = () => {
  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
    >
      <ContactForm />
    </GoogleReCaptchaProvider>
  );
};

export default ContactSection;
