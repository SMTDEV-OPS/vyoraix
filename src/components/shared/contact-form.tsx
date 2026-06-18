"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { SERVICE_OPTIONS } from "@/lib/constants";

interface FormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

const initialForm: FormData = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Full name is required";
  }
  if (!data.companyName.trim()) {
    errors.companyName = "Company name is required";
  }
  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address";
  }
  if (!data.phone.trim()) {
    errors.phone = "Phone number is required";
  }
  if (!data.service) {
    errors.service = "Please select a service";
  }
  if (!data.message.trim()) {
    errors.message = "Message is required";
  }

  return errors;
}

export function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setForm(initialForm);
    toast.success(
      "Thank you for reaching out. We will connect with you within 4 hours."
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-slate-200">
            Full Name
          </Label>
          <Input
            id="fullName"
            value={form.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            placeholder="John Smith"
            className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
            aria-invalid={!!errors.fullName}
          />
          {errors.fullName && (
            <p className="text-sm text-red-400">{errors.fullName}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="companyName" className="text-slate-200">
            Company Name
          </Label>
          <Input
            id="companyName"
            value={form.companyName}
            onChange={(e) => handleChange("companyName", e.target.value)}
            placeholder="Acme Corporation"
            className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
            aria-invalid={!!errors.companyName}
          />
          {errors.companyName && (
            <p className="text-sm text-red-400">{errors.companyName}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-slate-200">
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="john@company.com"
            className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="text-sm text-red-400">{errors.email}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-slate-200">
            Phone Number
          </Label>
          <Input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <p className="text-sm text-red-400">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="service" className="text-slate-200">
          Service Interested In
        </Label>
        <Select
          value={form.service}
          onValueChange={(value) => handleChange("service", value ?? "")}
        >
          <SelectTrigger
            id="service"
            className="w-full border-white/10 bg-white/5 text-white"
            aria-invalid={!!errors.service}
          >
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent className="border-white/10 bg-vyora-navy">
            {SERVICE_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.service && (
          <p className="text-sm text-red-400">{errors.service}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="text-slate-200">
          Message
        </Label>
        <Textarea
          id="message"
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="Tell us about your customer experience needs..."
          rows={5}
          className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="text-sm text-red-400">{errors.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-12 w-full rounded-xl bg-vyora-blue text-base font-semibold hover:bg-vyora-blue-bright hover:glow-blue-sm sm:w-auto sm:px-10"
      >
        {isSubmitting ? "Submitting..." : "Request a Proposal"}
      </Button>
    </form>
  );
}
