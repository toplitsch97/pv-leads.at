"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { siteContent } from "@/data/content"
import { submitPartnerLead } from "@/app/actions/leads"

type FormStatus = "idle" | "submitting" | "success" | "error"

interface FormData {
  company: string
  contact: string
  email: string
  phone: string
  region: string
  website: string
}

export function PartnerRegistrationForm() {
  const { fields, cta, hint, privacy } = siteContent.partnerForm

  const [formData, setFormData] = useState<FormData>({
    company: "",
    contact: "",
    email: "",
    phone: "",
    region: "",
    website: "",
  })
  const [agreed, setAgreed] = useState(false)
  const [status, setStatus] = useState<FormStatus>("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("submitting")
    try {
      const result = await submitPartnerLead(formData)
      if (result.success) {
        setStatus("success")
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <CheckCircle2 className="h-12 w-12 text-primary-600" />
        <h3 className="mt-4 text-xl font-semibold text-secondary-900">
          Vielen Dank!
        </h3>
        <p className="mt-2 text-secondary-600">
          Wir melden uns innerhalb von 48 Stunden bei Ihnen.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {status === "error" && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
          Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.
        </div>
      )}

      {/* Firmenname - volle Breite */}
      <div className="space-y-1.5">
        <Label htmlFor="company">{fields[0].label} *</Label>
        <Input
          id="company"
          name="company"
          placeholder={fields[0].placeholder}
          required={fields[0].required}
          value={formData.company}
          onChange={handleChange}
        />
      </div>

      {/* Ansprechpartner - volle Breite */}
      <div className="space-y-1.5">
        <Label htmlFor="contact">{fields[1].label} *</Label>
        <Input
          id="contact"
          name="contact"
          placeholder={fields[1].placeholder}
          required={fields[1].required}
          value={formData.contact}
          onChange={handleChange}
        />
      </div>

      {/* E-Mail + Telefon - 2 Spalten */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">{fields[2].label} *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder={fields[2].placeholder}
            required={fields[2].required}
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">{fields[3].label} *</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder={fields[3].placeholder}
            required={fields[3].required}
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Region - volle Breite */}
      <div className="space-y-1.5">
        <Label htmlFor="region">{fields[4].label} *</Label>
        <Input
          id="region"
          name="region"
          placeholder={fields[4].placeholder}
          required={fields[4].required}
          value={formData.region}
          onChange={handleChange}
        />
      </div>

      {/* Website - volle Breite */}
      <div className="space-y-1.5">
        <Label htmlFor="website">{fields[5].label}</Label>
        <Input
          id="website"
          name="website"
          type="url"
          placeholder={fields[5].placeholder}
          value={formData.website}
          onChange={handleChange}
        />
      </div>

      {/* DSGVO Checkbox */}
      <div className="flex items-start gap-3">
        <Checkbox
          id="privacy"
          checked={agreed}
          onCheckedChange={(checked) => setAgreed(checked)}
          className="mt-0.5"
        />
        <Label
          htmlFor="privacy"
          className="text-sm text-secondary-600 leading-relaxed font-normal cursor-pointer"
        >
          {privacy}
        </Label>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={!agreed || status === "submitting"}
        className="w-full rounded-xl bg-primary-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-600/30 hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none"
      >
        {status === "submitting" ? "Wird gesendet..." : `${cta} \u2192`}
      </Button>

      <p className="text-center text-sm text-secondary-500">{hint}</p>
    </form>
  )
}
