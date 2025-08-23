"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface Paiement {
  id: number
  numero: string
  type: "Entrant" | "Sortant"
  montant: number
  devise: string
  statut: "Réussi" | "En attente" | "Échoué" | "Annulé"
  methode: "Carte bancaire" | "Virement" | "PayPal" | "Chèque" | "Espèces"
  date: string
  description: string
  client?: string
  fournisseur?: string
  facture?: string
  frais?: number
}

interface PaiementModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (paiement: any) => void
  paiement?: Paiement | null
}

export default function PaiementModal({ isOpen, onClose, onSubmit, paiement }: PaiementModalProps) {
  const [formData, setFormData] = useState({
    type: "Entrant" as const,
    montant: "",
    devise: "EUR",
    statut: "En attente" as const,
    methode: "Carte bancaire" as const,
    date: "",
    description: "",
    client: "",
    fournisseur: "",
    facture: "",
    frais: "",
  })

  useEffect(() => {
    if (paiement) {
      setFormData({
        type: paiement.type,
        montant: paiement.montant.toString(),
        devise: paiement.devise,
        statut: paiement.statut,
        methode: paiement.methode,
        date: paiement.date.split("T")[0],
        description: paiement.description,
        client: paiement.client || "",
        fournisseur: paiement.fournisseur || "",
        facture: paiement.facture || "",
        frais: paiement.frais?.toString() || "",
      })
    } else {
      const today = new Date().toISOString().split("T")[0]
      setFormData({
        type: "Entrant",
        montant: "",
        devise: "EUR",
        statut: "En attente",
        methode: "Carte bancaire",
        date: today,
        description: "",
        client: "",
        fournisseur: "",
        facture: "",
        frais: "",
      })
    }
  }, [paiement, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const paiementData = {
      ...(paiement && { id: paiement.id, numero: paiement.numero }),
      type: formData.type,
      montant: Number.parseFloat(formData.montant),
      devise: formData.devise,
      statut: formData.statut,
      methode: formData.methode,
      date: new Date(formData.date).toISOString(),
      description: formData.description,
      client: formData.client || undefined,
      fournisseur: formData.fournisseur || undefined,
      facture: formData.facture || undefined,
      frais: formData.frais ? Number.parseFloat(formData.frais) : undefined,
    }

    onSubmit(paiementData)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{paiement ? "Modifier le paiement" : "Nouveau paiement"}</DialogTitle>
          <DialogDescription>
            {paiement
              ? "Modifiez les informations du paiement ci-dessous."
              : "Enregistrez un nouveau paiement dans le système."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Informations principales */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="type">Type de paiement *</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value: "Entrant" | "Sortant") => setFormData({ ...formData, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Entrant">Entrant (Encaissement)</SelectItem>
                    <SelectItem value="Sortant">Sortant (Décaissement)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="montant">Montant *</Label>
                <Input
                  id="montant"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.montant}
                  onChange={(e) => setFormData({ ...formData, montant: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="devise">Devise</Label>
                <Select value={formData.devise} onValueChange={(value) => setFormData({ ...formData, devise: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="GBP">GBP (£)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="frais">Frais (optionnel)</Label>
                <Input
                  id="frais"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.frais}
                  onChange={(e) => setFormData({ ...formData, frais: e.target.value })}
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* Détails du paiement */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="methode">Méthode de paiement *</Label>
                <Select
                  value={formData.methode}
                  onValueChange={(value: any) => setFormData({ ...formData, methode: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Carte bancaire">Carte bancaire</SelectItem>
                    <SelectItem value="Virement">Virement bancaire</SelectItem>
                    <SelectItem value="PayPal">PayPal</SelectItem>
                    <SelectItem value="Chèque">Chèque</SelectItem>
                    <SelectItem value="Espèces">Espèces</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="statut">Statut</Label>
                <Select
                  value={formData.statut}
                  onValueChange={(value: any) => setFormData({ ...formData, statut: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="En attente">En attente</SelectItem>
                    <SelectItem value="Réussi">Réussi</SelectItem>
                    <SelectItem value="Échoué">Échoué</SelectItem>
                    <SelectItem value="Annulé">Annulé</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="date">Date du paiement *</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          {/* Informations complémentaires */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                placeholder="Description du paiement..."
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="client">Client (si applicable)</Label>
                <Input
                  id="client"
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  placeholder="Nom du client"
                />
              </div>

              <div>
                <Label htmlFor="fournisseur">Fournisseur (si applicable)</Label>
                <Input
                  id="fournisseur"
                  value={formData.fournisseur}
                  onChange={(e) => setFormData({ ...formData, fournisseur: e.target.value })}
                  placeholder="Nom du fournisseur"
                />
              </div>

              <div>
                <Label htmlFor="facture">Numéro de facture</Label>
                <Input
                  id="facture"
                  value={formData.facture}
                  onChange={(e) => setFormData({ ...formData, facture: e.target.value })}
                  placeholder="FAC-2024-001"
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button type="submit">{paiement ? "Modifier" : "Enregistrer"} le paiement</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
