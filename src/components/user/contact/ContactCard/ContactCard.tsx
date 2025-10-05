import React, { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Instagram } from "lucide-react";
import { useCreateContact } from "../../../../hooks/contact/useContact";
// import { useCreateContact } from "@/hooks/contact/useContact";

type FormState = {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  message: string;
};

export default function ContactCard() {
  const { mutateAsync, isPending, isSuccess, error, reset } =
    useCreateContact();

  const [form, setForm] = useState<FormState>({
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [errs, setErrs] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );

  const onChange =
    (name: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((s) => ({ ...s, [name]: e.target.value }));
      setErrs((e1) => ({ ...e1, [name]: undefined }));
    };

  const validate = (state: FormState) => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!state.first_name.trim()) e.first_name = "Required";
    if (!state.last_name.trim()) e.last_name = "Required";
    if (!state.email.trim()) e.email = "Required";
    else if (!/^\S+@\S+\.\S+$/.test(state.email)) e.email = "Invalid email";
    if (!state.phone.trim()) e.phone = "Required";
    if (!state.message.trim()) e.message = "Required";
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const v = validate(form);
    if (Object.keys(v).length) {
      setErrs(v);
      return;
    }
    try {
      await mutateAsync(form);
      // نجاح: فضّي الحقول
      setForm({
        first_name: "",
        last_name: "",
        phone: "",
        email: "",
        message: "",
      });
      setErrs({});
    } catch {
      // الخطأ يُعرض تحت الزر تلقائيًا من error
    }
  };

  return (
    <section className="min-h-screen w-full bg-black/95 text-white flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl">
        <div className="relative grid grid-cols-1 md:grid-cols-[340px_1fr] rounded-2xl shadow-2xl overflow-hidden">
          {/* Left panel */}
          <aside className="relative bg-[#627064]/95 text-white p-8 md:p-10">
            <h2 className="text-xl font-semibold tracking-wide">
              Contact Information
            </h2>

            <ul className="mt-8 space-y-6 text-sm/6">
              <li className="flex items-start gap-4">
                <span className="mt-0.5">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="opacity-90">+963 950 989 150</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <a
                    href="mailto:marketing@johara-arch.com"
                    className="underline decoration-white/30 hover:decoration-white"
                  >
                    marketing@johara-arch.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p>Damascus – Syria</p>
                  <p className="opacity-85">UAE – Dubai</p>
                </div>
              </li>
            </ul>

            <div className="mt-10 flex items-center gap-4">
              <a
                href="#"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center h-8 w-8 rounded-full ring-1 ring-white/40 hover:bg-white/10 transition"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex items-center justify-center h-8 w-8 rounded-full ring-1 ring-white/40 hover:bg-white/10 transition"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>

            <div className="absolute -right-10 bottom-14 h-16 w-16 md:h-20 md:w-20 rounded-full bg-white shadow-xl" />
          </aside>

          {/* Right panel (form) */}
          <div className="bg-[#F5F1E8] text-black p-6 sm:p-8 md:p-10">
            <form onSubmit={onSubmit} className="space-y-6">
              {/* Name row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Field
                  name="first_name"
                  label="First Name"
                  placeholder="John"
                  value={form.first_name}
                  onChange={onChange("first_name")}
                  error={errs.first_name}
                />
                <Field
                  name="last_name"
                  label="Last Name"
                  placeholder="Doe"
                  value={form.last_name}
                  onChange={onChange("last_name")}
                  error={errs.last_name}
                />
              </div>

              {/* Email / Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Field
                  name="email"
                  type="email"
                  label="Email"
                  placeholder="john@domain.com"
                  value={form.email}
                  onChange={onChange("email")}
                  error={errs.email}
                />
                <Field
                  name="phone"
                  label="Phone Number"
                  placeholder="+1 012 3456 789"
                  value={form.phone}
                  onChange={onChange("phone")}
                  error={errs.phone}
                />
              </div>

              {/* Message */}
              <div>
                <Label>Message</Label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Write your message..."
                  className={`mt-1.5 w-full resize-none rounded-md bg-transparent border-0 border-b border-black/25 focus:border-black/60 focus:outline-none px-0 py-2 placeholder:text-black/40 ${
                    errs.message ? "border-red-500/70" : ""
                  }`}
                  value={form.message}
                  onChange={onChange("message")}
                />
                {errs.message && (
                  <p className="mt-1 text-xs text-red-600">{errs.message}</p>
                )}
              </div>

              {/* Alerts */}
              {isSuccess && (
                <div className="text-sm text-green-700">
                  Message sent successfully.
                  <button
                    type="button"
                    className="ml-2 underline"
                    onClick={() => reset()}
                  >
                    hide
                  </button>
                </div>
              )}
              {error && (
                <div className="text-sm text-red-700">
                  Failed to send. Please try again.
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-2 rounded-md bg-[#627064] px-5 py-2 text-sm font-medium text-white shadow hover:bg-[#4f5f55] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5B6B60] focus:ring-offset-[#EFE8DC] disabled:opacity-60"
                >
                  {isPending ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-[12px] uppercase tracking-wide text-black/60">
      {children}
    </label>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`mt-1.5 block w-full bg-transparent border-0 border-b border-black/25 focus:border-black/60 focus:outline-none px-0 py-2 placeholder:text-black/40 ${
          error ? "border-red-500/70" : ""
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
