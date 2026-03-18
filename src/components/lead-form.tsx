"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Upload } from "lucide-react";
import { siteContent } from "@/content/site-content";
import {
  initialLeadFormValues,
  leadFormSchema,
  type LeadFormValues,
} from "@/lib/form-schema";
import { cn } from "@/lib/utils";

type FieldName = keyof LeadFormValues | "damagePhoto";

type LeadFormProps = {
  formId?: string;
  title?: string;
  description?: string;
  className?: string;
};

const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];

export default function LeadForm({
  formId = "lead-form",
  title = "Request a callback",
  description = "Tell us the issue, preferred branch, and car details. The team can follow up by phone or WhatsApp.",
  className,
}: LeadFormProps) {
  const [formValues, setFormValues] = useState<LeadFormValues>(initialLeadFormValues);
  const [damagePhoto, setDamagePhoto] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const serviceOptions = siteContent.services.map((service) => service.title);
  const branchOptions = siteContent.branches.map((branch) => branch.name);

  function updateField<K extends keyof LeadFormValues>(field: K, value: LeadFormValues[K]) {
    setFormValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setIsSuccess(false);
  }

  function handlePhotoChange(file: File | null) {
    setDamagePhoto(file);
    setErrors((current) => ({ ...current, damagePhoto: undefined }));
    setIsSuccess(false);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: Partial<Record<FieldName, string>> = {};
    const result = leadFormSchema.safeParse(formValues);

    if (!result.success) {
      for (const [field, messages] of Object.entries(result.error.flatten().fieldErrors)) {
        if (messages?.[0]) {
          nextErrors[field as keyof LeadFormValues] = messages[0];
        }
      }
    }

    if (damagePhoto) {
      if (!allowedImageTypes.includes(damagePhoto.type)) {
        nextErrors.damagePhoto = "Upload a JPG, PNG, or WEBP image.";
      }

      if (damagePhoto.size > 5 * 1024 * 1024) {
        nextErrors.damagePhoto = "Damage photo must be under 5 MB.";
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setIsSuccess(false);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 700));

    // Replace this demo submit flow with an API call to email, CRM, Google Sheets, or WhatsApp automation.
    setFormValues(initialLeadFormValues);
    setDamagePhoto(null);
    setIsSubmitting(false);
    setIsSuccess(true);
  }

  return (
    <div
      className={cn(
        "rounded-[2rem] border border-white/60 bg-white/90 p-5 shadow-[0_28px_80px_rgba(8,25,58,0.16)] backdrop-blur sm:p-7",
        className
      )}
    >
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-blue)]">
          Free Estimate
        </p>
        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-slate-950">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
      </div>

      <form className="space-y-4" id={formId} noValidate onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            error={errors.name}
            htmlFor={`${formId}-name`}
            label="Name"
            required
          >
            <input
              className={inputClassName}
              id={`${formId}-name`}
              name="name"
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="Your full name"
              value={formValues.name}
            />
          </FormField>

          <FormField
            error={errors.phone}
            htmlFor={`${formId}-phone`}
            label="Mobile number"
            required
          >
            <input
              className={inputClassName}
              id={`${formId}-phone`}
              inputMode="tel"
              name="phone"
              onChange={(event) => updateField("phone", event.target.value)}
              placeholder="10-digit mobile number"
              value={formValues.phone}
            />
          </FormField>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            error={errors.brandModel}
            htmlFor={`${formId}-brandModel`}
            label="Car brand / model"
            required
          >
            <input
              className={inputClassName}
              id={`${formId}-brandModel`}
              name="brandModel"
              onChange={(event) => updateField("brandModel", event.target.value)}
              placeholder="Ex: Hyundai i20"
              value={formValues.brandModel}
            />
          </FormField>

          <FormField
            error={errors.service}
            htmlFor={`${formId}-service`}
            label="Service needed"
            required
          >
            <select
              className={inputClassName}
              id={`${formId}-service`}
              name="service"
              onChange={(event) => updateField("service", event.target.value)}
              value={formValues.service}
            >
              <option value="">Select a service</option>
              {serviceOptions.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            error={errors.branch}
            htmlFor={`${formId}-branch`}
            label="Preferred branch"
            required
          >
            <select
              className={inputClassName}
              id={`${formId}-branch`}
              name="branch"
              onChange={(event) => updateField("branch", event.target.value)}
              value={formValues.branch}
            >
              <option value="">Select branch</option>
              {branchOptions.map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            error={errors.damagePhoto}
            htmlFor={`${formId}-damagePhoto`}
            label="Damage photo"
          >
            <label
              className={cn(
                inputClassName,
                "flex cursor-pointer items-center justify-between gap-3 py-3"
              )}
              htmlFor={`${formId}-damagePhoto`}
            >
              <span className="truncate text-sm text-slate-500">
                {damagePhoto?.name ?? "Optional upload for damage inspection"}
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                <Upload className="h-4 w-4" />
              </span>
            </label>
            <input
              accept=".jpg,.jpeg,.png,.webp"
              className="sr-only"
              id={`${formId}-damagePhoto`}
              name="damagePhoto"
              onChange={(event) => handlePhotoChange(event.target.files?.[0] ?? null)}
              type="file"
            />
          </FormField>
        </div>

        <FormField
          error={errors.message}
          htmlFor={`${formId}-message`}
          label="Message / problem description"
          required
        >
          <textarea
            className={cn(inputClassName, "min-h-32 resize-none py-3")}
            id={`${formId}-message`}
            name="message"
            onChange={(event) => updateField("message", event.target.value)}
            placeholder="Tell us what happened, what service you need, or how urgent the repair is."
            value={formValues.message}
          />
        </FormField>

        <button
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--color-blue)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--color-blue-strong)] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Submitting..." : "Request Callback"}
          <ArrowRight className="h-4 w-4" />
        </button>

        <p className="text-xs leading-6 text-slate-500">
          This form is ready to connect to email, Google Sheets, CRM, or WhatsApp workflows later.
        </p>

        {isSuccess ? (
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Thank you. Our team will contact you shortly. For urgent accident repair, calling or
              WhatsApp is the fastest option.
            </p>
          </div>
        ) : null}
      </form>
    </div>
  );
}

type FormFieldProps = {
  children: React.ReactNode;
  error?: string;
  htmlFor: string;
  label: string;
  required?: boolean;
};

function FormField({ children, error, htmlFor, label, required }: FormFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-800" htmlFor={htmlFor}>
        {label} {required ? <span className="text-[var(--color-gold-strong)]">*</span> : null}
      </label>
      {children}
      {error ? <p className="mt-2 text-xs font-medium text-rose-600">{error}</p> : null}
    </div>
  );
}

const inputClassName =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[var(--color-blue)] focus:ring-4 focus:ring-[rgba(11,47,107,0.08)]";
