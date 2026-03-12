"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  logoutAdmin,
  updateLeadStatus,
  updateLeadNotes,
  deleteLead,
} from "@/app/actions/auth";
import {
  LogOut,
  Search,
  Trash2,
  MessageSquare,
  X,
  Building2,
  Mail,
  Phone,
  MapPin,
  Globe,
  User,
  Clock,
} from "lucide-react";

interface Lead {
  id: string;
  company: string;
  contact: string;
  email: string;
  phone: string;
  region: string;
  website: string | null;
  status: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

interface AdminDashboardProps {
  initialLeads: Lead[];
}

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  neu: { label: "Neu", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  kontaktiert: { label: "Kontaktiert", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  partner: { label: "Partner", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  abgelehnt: { label: "Abgelehnt", color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
};

const FILTERS = ["alle", "neu", "kontaktiert", "partner", "abgelehnt"] as const;

export function AdminDashboard({ initialLeads }: AdminDashboardProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [filter, setFilter] = useState<string>("alle");
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [editNotes, setEditNotes] = useState("");

  const filteredLeads = leads.filter((lead) => {
    const matchesFilter = filter === "alle" || lead.status === filter;
    const matchesSearch =
      !search ||
      lead.company.toLowerCase().includes(search.toLowerCase()) ||
      lead.contact.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase()) ||
      lead.region.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const counts = {
    alle: leads.length,
    neu: leads.filter((l) => l.status === "neu").length,
    kontaktiert: leads.filter((l) => l.status === "kontaktiert").length,
    partner: leads.filter((l) => l.status === "partner").length,
    abgelehnt: leads.filter((l) => l.status === "abgelehnt").length,
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    const result = await updateLeadStatus(id, newStatus);
    if (result.success) {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status: newStatus } : l))
      );
      if (selectedLead?.id === id) {
        setSelectedLead((prev) => (prev ? { ...prev, status: newStatus } : null));
      }
    }
  };

  const handleSaveNotes = async (id: string) => {
    const result = await updateLeadNotes(id, editNotes);
    if (result.success) {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, notes: editNotes } : l))
      );
      if (selectedLead?.id === id) {
        setSelectedLead((prev) => (prev ? { ...prev, notes: editNotes } : null));
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Lead wirklich löschen?")) return;
    const result = await deleteLead(id);
    if (result.success) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
      if (selectedLead?.id === id) setSelectedLead(null);
    }
  };

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAdmin();
      router.push("/admin/login");
      router.refresh();
    });
  };

  const openDetail = (lead: Lead) => {
    setSelectedLead(lead);
    setEditNotes(lead.notes || "");
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("de-AT", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-secondary-950 text-white">
      {/* Header */}
      <header className="border-b border-secondary-800 bg-secondary-900/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-xl font-bold">PV-Leads CRM</h1>
            <p className="text-sm text-secondary-400">
              {counts.alle} Leads insgesamt · {counts.neu} neue
            </p>
          </div>
          <button
            onClick={handleLogout}
            disabled={isPending}
            className="flex items-center gap-2 rounded-lg border border-secondary-700 px-3 py-2 text-sm text-secondary-300 transition hover:bg-secondary-800 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Abmelden
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Filters & Search */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                  filter === f
                    ? "border-primary-600 bg-primary-600/10 text-primary-400"
                    : "border-secondary-700 text-secondary-400 hover:border-secondary-600 hover:text-secondary-300"
                }`}
              >
                {f === "alle" ? "Alle" : STATUS_CONFIG[f]?.label ?? f}{" "}
                <span className="ml-1 text-xs opacity-60">
                  {counts[f as keyof typeof counts]}
                </span>
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-500" />
            <input
              type="text"
              placeholder="Suchen..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-secondary-700 bg-secondary-800 py-2 pl-9 pr-3 text-sm text-white placeholder-secondary-500 outline-none transition focus:border-primary-600 sm:w-64"
            />
          </div>
        </div>

        {/* Leads Table */}
        <div className="overflow-hidden rounded-xl border border-secondary-800 bg-secondary-900/50">
          {/* Desktop Table */}
          <div className="hidden lg:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-secondary-800 text-left text-xs font-medium uppercase tracking-wider text-secondary-500">
                  <th className="px-4 py-3">Firma</th>
                  <th className="px-4 py-3">Kontakt</th>
                  <th className="px-4 py-3">Region</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Datum</th>
                  <th className="px-4 py-3 text-right">Aktionen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-secondary-800/50">
                {filteredLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="cursor-pointer transition hover:bg-secondary-800/30"
                    onClick={() => openDetail(lead)}
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium">{lead.company}</div>
                      <div className="text-xs text-secondary-500">{lead.email}</div>
                    </td>
                    <td className="px-4 py-3 text-sm text-secondary-300">
                      {lead.contact}
                    </td>
                    <td className="px-4 py-3 text-sm text-secondary-300">
                      {lead.region}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                          STATUS_CONFIG[lead.status]?.bg ?? ""
                        } ${STATUS_CONFIG[lead.status]?.color ?? ""}`}
                      >
                        {STATUS_CONFIG[lead.status]?.label ?? lead.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-secondary-500">
                      {formatDate(lead.created_at)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div
                        className="flex items-center justify-end gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            handleStatusChange(lead.id, e.target.value)
                          }
                          className="rounded-md border border-secondary-700 bg-secondary-800 px-2 py-1 text-xs text-secondary-300 outline-none"
                        >
                          {Object.entries(STATUS_CONFIG).map(([key, val]) => (
                            <option key={key} value={key}>
                              {val.label}
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleDelete(lead.id)}
                          className="rounded-md p-1.5 text-secondary-500 transition hover:bg-red-500/10 hover:text-red-400"
                          title="Löschen"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="divide-y divide-secondary-800/50 lg:hidden">
            {filteredLeads.map((lead) => (
              <div
                key={lead.id}
                className="cursor-pointer p-4 transition hover:bg-secondary-800/30"
                onClick={() => openDetail(lead)}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-medium">{lead.company}</div>
                    <div className="mt-0.5 text-sm text-secondary-400">
                      {lead.contact}
                    </div>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                      STATUS_CONFIG[lead.status]?.bg ?? ""
                    } ${STATUS_CONFIG[lead.status]?.color ?? ""}`}
                  >
                    {STATUS_CONFIG[lead.status]?.label ?? lead.status}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-secondary-500">
                  <span>{lead.region}</span>
                  <span>·</span>
                  <span>{formatDate(lead.created_at)}</span>
                </div>
              </div>
            ))}
          </div>

          {filteredLeads.length === 0 && (
            <div className="py-12 text-center text-secondary-500">
              {search
                ? "Keine Leads gefunden."
                : "Noch keine Leads vorhanden."}
            </div>
          )}
        </div>
      </div>

      {/* Detail Slide-over */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSelectedLead(null)}
          />
          <div className="relative w-full max-w-md overflow-y-auto bg-secondary-900 shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-secondary-800 bg-secondary-900/95 px-5 py-4 backdrop-blur-sm">
              <h2 className="text-lg font-semibold">Lead Details</h2>
              <button
                onClick={() => setSelectedLead(null)}
                className="rounded-lg p-1.5 text-secondary-400 transition hover:bg-secondary-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-5">
              {/* Company Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-primary-500" />
                  <div>
                    <div className="font-semibold text-lg">{selectedLead.company}</div>
                  </div>
                </div>

                <div className="grid gap-3 rounded-lg border border-secondary-800 bg-secondary-800/30 p-4">
                  <div className="flex items-center gap-3">
                    <User className="h-4 w-4 text-secondary-500" />
                    <span className="text-sm">{selectedLead.contact}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-secondary-500" />
                    <a
                      href={`mailto:${selectedLead.email}`}
                      className="text-sm text-primary-400 hover:underline"
                    >
                      {selectedLead.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-secondary-500" />
                    <a
                      href={`tel:${selectedLead.phone}`}
                      className="text-sm text-primary-400 hover:underline"
                    >
                      {selectedLead.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-secondary-500" />
                    <span className="text-sm">{selectedLead.region}</span>
                  </div>
                  {selectedLead.website && (
                    <div className="flex items-center gap-3">
                      <Globe className="h-4 w-4 text-secondary-500" />
                      <a
                        href={selectedLead.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary-400 hover:underline"
                      >
                        {selectedLead.website}
                      </a>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-secondary-500" />
                    <span className="text-sm text-secondary-400">
                      {formatDate(selectedLead.created_at)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="mb-2 block text-sm font-medium text-secondary-400">
                  Status
                </label>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(STATUS_CONFIG).map(([key, val]) => (
                    <button
                      key={key}
                      onClick={() => handleStatusChange(selectedLead.id, key)}
                      className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                        selectedLead.status === key
                          ? `${val.bg} ${val.color}`
                          : "border-secondary-700 text-secondary-500 hover:border-secondary-600"
                      }`}
                    >
                      {val.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="mb-2 block text-sm font-medium text-secondary-400">
                  <MessageSquare className="mr-1.5 inline h-4 w-4" />
                  Notizen
                </label>
                <textarea
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  rows={4}
                  placeholder="Notizen zu diesem Lead..."
                  className="w-full rounded-lg border border-secondary-700 bg-secondary-800 px-3 py-2.5 text-sm text-white placeholder-secondary-500 outline-none transition focus:border-primary-600"
                />
                <button
                  onClick={() => handleSaveNotes(selectedLead.id)}
                  className="mt-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-700"
                >
                  Notizen speichern
                </button>
              </div>

              {/* Delete */}
              <div className="border-t border-secondary-800 pt-4">
                <button
                  onClick={() => handleDelete(selectedLead.id)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-500/20 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                >
                  <Trash2 className="h-4 w-4" />
                  Lead löschen
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
