"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  CONTACT_FIELDS,
  CONTACT_NEEDS,
  TEAM_SIZES,
  validateContactField,
  type ContactField,
} from "@/lib/contact-validation";

type ContactValues = {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  teamSize: string;
  need: string;
  message: string;
  consent: boolean;
  website: string;
};

type FieldName = ContactField;
type FieldErrors = Partial<Record<FieldName, string>>;

const initialValues: ContactValues = {
  fullName: "",
  email: "",
  company: "",
  phone: "",
  teamSize: "1 to 10",
  need: "Book a demo",
  message: "",
  consent: false,
  website: "",
};

const fields = CONTACT_FIELDS;

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const controls = useRef<Partial<Record<FieldName, HTMLElement | null>>>({});

  useEffect(() => {
    if (status !== "success") return;
    const timer = window.setTimeout(() => setStatus("idle"), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  function update(name: FieldName | "website", value: string | boolean) {
    const updated = { ...values, [name]: value };
    setValues(updated);
    if (name !== "website" && errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: validateContactField(name, updated[name]) }));
    }
    if (status === "error") setStatus("idle");
  }

  function blur(name: FieldName) {
    setErrors((previous) => ({ ...previous, [name]: validateContactField(name, values[name]) }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    for (const name of fields) {
      const error = validateContactField(name, values[name]);
      if (error) nextErrors[name] = error;
    }
    setErrors(nextErrors);
    const firstInvalid = fields.find((name) => nextErrors[name]);
    if (firstInvalid) {
      controls.current[firstInvalid]?.focus();
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      const response = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) {
        setServerError(typeof result.message === "string" ? result.message : "Your request could not be sent right now.");
        setStatus("error");
        return;
      }
      setStatus("success");
      setValues(initialValues);
      setErrors({});
    } catch {
      setServerError("Your request could not be sent right now. Please try again.");
      setStatus("error");
    }
  }

  function fieldProps(name: FieldName) {
    return {
      id: name,
      name,
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
      onBlur: () => blur(name),
      ref: (element: HTMLElement | null) => { controls.current[name] = element; },
    };
  }

  function errorMessage(name: FieldName) {
    return errors[name] ? <span className="field-error block text-[10px] leading-[1.45] text-[#a52828]" id={`${name}-error`}>{errors[name]}</span> : null;
  }

  if (status === "success") {
    return (
      <div className="form-success flex min-h-[480px] flex-col items-start justify-center" role="status">
        <span className="success-icon grid h-10 w-10 place-items-center rounded-full bg-mint text-xl text-accent-ink" aria-hidden="true">✓</span>
        <h3 className="mb-[7px] mt-5 max-w-[400px] text-[30px] font-semibold leading-[1.2]">Thanks. We will be in touch soon.</h3>
        <p className="text-[13px] text-ink-2">Your request has been sent.</p>
        <button className="text-button border-0 bg-transparent p-0 text-xs font-semibold text-accent-ink underline underline-offset-[3px]" type="button" onClick={() => setStatus("idle")}>
          Send another request
        </button>
      </div>
    );
  }
    
  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-grid grid grid-cols-2 gap-x-[15px] gap-y-[17px] max-[760px]:grid-cols-1">
        <div className="form-field flex min-w-0 flex-col gap-[6px]">
          <label className="text-[11px] font-semibold text-ink" htmlFor="fullName">Full name <span className="text-accent-ink">*</span></label>
          <input
            {...fieldProps("fullName")}
            className="min-h-[43px] w-full rounded-[5px] border border-[#b9c9bb] bg-white px-3 py-[10px] text-xs text-ink aria-[invalid=true]:border-[#a52828]"
            autoComplete="name"
            maxLength={120}
            required
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
          />
          {errorMessage("fullName")}
        </div>
        <div className="form-field flex min-w-0 flex-col gap-[6px]">
          <label className="text-[11px] font-semibold text-ink" htmlFor="email">Work email <span className="text-accent-ink">*</span></label>
          <input
            {...fieldProps("email")}
            className="min-h-[43px] w-full rounded-[5px] border border-[#b9c9bb] bg-white px-3 py-[10px] text-xs text-ink aria-[invalid=true]:border-[#a52828]"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
          />
          {errorMessage("email")}
        </div>
        <div className="form-field flex min-w-0 flex-col gap-[6px]">
          <label className="text-[11px] font-semibold text-ink" htmlFor="company">Company <span className="text-accent-ink">*</span></label>
          <input
            {...fieldProps("company")}
            className="min-h-[43px] w-full rounded-[5px] border border-[#b9c9bb] bg-white px-3 py-[10px] text-xs text-ink aria-[invalid=true]:border-[#a52828]"
            autoComplete="organization"
            maxLength={120}
            required
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
          />
          {errorMessage("company")}
        </div>
        <div className="form-field flex min-w-0 flex-col gap-[6px]">
          <label className="text-[11px] font-semibold text-ink" htmlFor="phone">Phone <span className="text-accent-ink">*</span></label>
          <input
            {...fieldProps("phone")}
            className="min-h-[43px] w-full rounded-[5px] border border-[#b9c9bb] bg-white px-3 py-[10px] text-xs text-ink aria-[invalid=true]:border-[#a52828]"
            type="text"
            autoComplete="tel"
            inputMode="numeric"
            pattern="[0-9]{10}"
            maxLength={10}
            required
            value={values.phone}
            onChange={(event) => update("phone", event.target.value.replace(/\D/g, "").slice(0, 10))}
          />
          {errorMessage("phone")}
        </div>
        <div className="form-field flex min-w-0 flex-col gap-[6px]">
          <label className="text-[11px] font-semibold text-ink" htmlFor="teamSize">Team size</label>
          <select className="min-h-[43px] w-full rounded-[5px] border border-[#b9c9bb] bg-white px-3 py-[10px] text-xs text-ink aria-[invalid=true]:border-[#a52828]" {...fieldProps("teamSize")} required value={values.teamSize} onChange={(event) => update("teamSize", event.target.value)}>
            {TEAM_SIZES.map((size) => <option key={size}>{size}</option>)}
          </select>
          {errorMessage("teamSize")}
        </div>
        <div className="form-field flex min-w-0 flex-col gap-[6px]">
          <label className="text-[11px] font-semibold text-ink" htmlFor="need">What do you need?</label>
          <select className="min-h-[43px] w-full rounded-[5px] border border-[#b9c9bb] bg-white px-3 py-[10px] text-xs text-ink aria-[invalid=true]:border-[#a52828]" {...fieldProps("need")} required value={values.need} onChange={(event) => update("need", event.target.value)}>
            {CONTACT_NEEDS.map((need) => <option key={need}>{need}</option>)}
          </select>
          {errorMessage("need")}
        </div>
        <div className="form-field form-field-wide col-span-full flex min-w-0 flex-col gap-[6px] max-[760px]:col-auto">
          <label className="text-[11px] font-semibold text-ink" htmlFor="message">Message <span className="text-accent-ink">*</span></label>
          <textarea
            {...fieldProps("message")}
            className="min-h-[106px] w-full resize-y rounded-[5px] border border-[#b9c9bb] bg-white px-3 py-[10px] text-xs text-ink aria-[invalid=true]:border-[#a52828]"
            rows={4}
            maxLength={1000}
            required
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
          />
          <div className="field-meta flex items-start justify-between gap-[10px]">
            {errorMessage("message")}
            <span className="character-count shrink-0 font-mono text-[9px] text-[#66776b]">{values.message.length}/1,000</span>
          </div>
        </div>
      </div>
      <div className="honeypot sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          className="min-h-[43px] w-full rounded-[5px] border border-[#b9c9bb] bg-white px-3 py-[10px] text-xs text-ink"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>
      <div className="consent-row mt-[19px] flex items-start gap-[10px]">
        <input
          {...fieldProps("consent")}
          className="mt-px h-4 w-4 shrink-0 accent-accent-ink aria-[invalid=true]:outline aria-[invalid=true]:outline-1 aria-[invalid=true]:outline-[#a52828]"
          type="checkbox"
          required
          checked={values.consent}
          onChange={(event) => update("consent", event.target.checked)}
        />
        <div>
          <label className="text-[10px] font-medium leading-[1.6] text-ink" htmlFor="consent">I agree that Command Center may reply to me about this request. <span className="text-accent-ink">*</span></label>
          {errorMessage("consent")}
        </div>
      </div>
      {status === "error" && <p className="form-server-error mb-0 mt-[14px] text-xs text-[#a52828]" role="alert">{serverError}</p>}
      <button className="button button-primary submit-button mt-[21px] inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-4 rounded-full border border-transparent bg-ink px-[23px] text-[13px] font-semibold text-white transition duration-150 hover:bg-[#17452b] disabled:cursor-wait disabled:opacity-70" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send request"}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="form-privacy mb-0 mt-3 text-center text-[9px] text-[#66776b]">We will only use your details to respond to this request.</p>
    </form>
  );
}
