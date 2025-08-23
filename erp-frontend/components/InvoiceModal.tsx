"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface Invoice {
  id: number
  client: string
  montant: number
  date: string
  statut: "En attente" | "Payée" | "Annulée"
  numero?: string
}

interface InvoiceModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (invoice: any) => void
  invoice?: Invoice | null
}

export default function InvoiceModal({ isOpen, onClose, onSubmit, invoice }: InvoiceModalProps) {
  const [formData, setFormData] = useState({
    client: "",
    montant: "",
    date: "",
    statut: "En attente" as const,
    numero: "",
  })

  useEffect(() => {
    if (invoice) {
      setFormData({
        client: invoice.client,
        montant: invoice.montant.toString(),
        date: invoice.date,
        statut: invoice.statut,
        numero: invoice.numero || "",
      })
    } else {
      const today = new Date().toISOString().split("T")[0]
      setFormData({
        client: "",
        montant: "",
        date: today,
        statut: "En attente",
        numero: "",
      })
    }
  }, [invoice, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const invoiceData = {
      ...(invoice && { id: invoice.id }),
      client: formData.client,
      montant: Number.parseFloat(formData.montant),
      date: formData.date,
      statut: formData.statut,
      numero: formData.numero,
    }

    onSubmit(invoiceData)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{invoice ? "Modifier la facture" : "Ajouter une facture"}</DialogTitle>
          <DialogDescription>
            {invoice
              ? "Modifiez les informations de la facture ci-dessous."
              : "Ajoutez une nouvelle facture à votre système."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="numero" className="text-right">
                Numéro
              </Label>
              <Input
                id="numero"
                value={formData.numero}
                onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
                className="col-span-3"
                placeholder="FAC-2024-001"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="client" className="text-right">
                Client
              </Label>
              <Input
                id="client"
                value={formData.client}
                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="montant" className="text-right">
                Montant (€)
              </Label>
              <Input
                id="montant"
                type="number"
                step="0.01"
                value={formData.montant}
                onChange={(e) => setFormData({ ...formData, montant: e.target.value })}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="date" className="text-right">
                Date
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="statut" className="text-right">
                Statut
              </Label>
              <Select
                value={formData.statut}
                onValueChange={(value: "En attente" | "Payée" | "Annulée") =>
                  setFormData({ ...formData, statut: value })
                }
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="En attente">En attente</SelectItem>
                  <SelectItem value="Payée">Payée</SelectItem>
                  <SelectItem value="Annulée">Annulée</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button type="submit">{invoice ? "Modifier" : "Ajouter"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
