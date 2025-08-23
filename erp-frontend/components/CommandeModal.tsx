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
import { Card } from "@/components/ui/card"
import { Plus, Trash2 } from "lucide-react"

interface Produit {
  nom: string
  quantite: number
  prix: number
}

interface Commande {
  id: number
  numero: string
  client: string
  produits: Produit[]
  montantTotal: number
  statut: "En attente" | "Confirmée" | "Expédiée" | "Livrée" | "Annulée"
  dateCommande: string
  dateLivraison?: string
  adresseLivraison: string
  methodePaiement: string
  notes?: string
}

interface CommandeModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (commande: any) => void
  commande?: Commande | null
}

export default function CommandeModal({ isOpen, onClose, onSubmit, commande }: CommandeModalProps) {
  const [formData, setFormData] = useState({
    client: "",
    produits: [{ nom: "", quantite: 1, prix: 0 }] as Produit[],
    statut: "En attente" as const,
    dateCommande: "",
    dateLivraison: "",
    adresseLivraison: "",
    methodePaiement: "",
    notes: "",
  })

  useEffect(() => {
    if (commande) {
      setFormData({
        client: commande.client,
        produits: commande.produits,
        statut: commande.statut,
        dateCommande: commande.dateCommande,
        dateLivraison: commande.dateLivraison || "",
        adresseLivraison: commande.adresseLivraison,
        methodePaiement: commande.methodePaiement,
        notes: commande.notes || "",
      })
    } else {
      const today = new Date().toISOString().split("T")[0]
      setFormData({
        client: "",
        produits: [{ nom: "", quantite: 1, prix: 0 }],
        statut: "En attente",
        dateCommande: today,
        dateLivraison: "",
        adresseLivraison: "",
        methodePaiement: "",
        notes: "",
      })
    }
  }, [commande, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const montantTotal = formData.produits.reduce((total, produit) => total + produit.quantite * produit.prix, 0)

    const commandeData = {
      ...(commande && { id: commande.id, numero: commande.numero }),
      client: formData.client,
      produits: formData.produits,
      montantTotal,
      statut: formData.statut,
      dateCommande: formData.dateCommande,
      dateLivraison: formData.dateLivraison || undefined,
      adresseLivraison: formData.adresseLivraison,
      methodePaiement: formData.methodePaiement,
      notes: formData.notes,
    }

    onSubmit(commandeData)
    onClose()
  }

  const addProduit = () => {
    setFormData({
      ...formData,
      produits: [...formData.produits, { nom: "", quantite: 1, prix: 0 }],
    })
  }

  const removeProduit = (index: number) => {
    if (formData.produits.length > 1) {
      setFormData({
        ...formData,
        produits: formData.produits.filter((_, i) => i !== index),
      })
    }
  }

  const updateProduit = (index: number, field: keyof Produit, value: string | number) => {
    const updatedProduits = formData.produits.map((produit, i) =>
      i === index ? { ...produit, [field]: value } : produit,
    )
    setFormData({ ...formData, produits: updatedProduits })
  }

  const calculateTotal = () => {
    return formData.produits.reduce((total, produit) => total + produit.quantite * produit.prix, 0)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{commande ? "Modifier la commande" : "Nouvelle commande"}</DialogTitle>
          <DialogDescription>
            {commande
              ? "Modifiez les informations de la commande ci-dessous."
              : "Créez une nouvelle commande en remplissant les informations ci-dessous."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Client et dates */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="client">Client *</Label>
                <Input
                  id="client"
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="dateCommande">Date de commande *</Label>
                <Input
                  id="dateCommande"
                  type="date"
                  value={formData.dateCommande}
                  onChange={(e) => setFormData({ ...formData, dateCommande: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="dateLivraison">Date de livraison prévue</Label>
                <Input
                  id="dateLivraison"
                  type="date"
                  value={formData.dateLivraison}
                  onChange={(e) => setFormData({ ...formData, dateLivraison: e.target.value })}
                />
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
                    <SelectItem value="Confirmée">Confirmée</SelectItem>
                    <SelectItem value="Expédiée">Expédiée</SelectItem>
                    <SelectItem value="Livrée">Livrée</SelectItem>
                    <SelectItem value="Annulée">Annulée</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Adresse et paiement */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="adresseLivraison">Adresse de livraison *</Label>
                <Textarea
                  id="adresseLivraison"
                  value={formData.adresseLivraison}
                  onChange={(e) => setFormData({ ...formData, adresseLivraison: e.target.value })}
                  rows={3}
                  required
                />
              </div>

              <div>
                <Label htmlFor="methodePaiement">Méthode de paiement *</Label>
                <Select
                  value={formData.methodePaiement}
                  onValueChange={(value) => setFormData({ ...formData, methodePaiement: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une méthode" />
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
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  placeholder="Notes additionnelles..."
                />
              </div>
            </div>
          </div>

          {/* Produits */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-lg font-semibold">Produits *</Label>
              <Button type="button" onClick={addProduit} variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Ajouter un produit
              </Button>
            </div>

            <div className="space-y-3">
              {formData.produits.map((produit, index) => (
                <Card key={index} className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="md:col-span-2">
                      <Label htmlFor={`produit-${index}`}>Nom du produit</Label>
                      <Input
                        id={`produit-${index}`}
                        value={produit.nom}
                        onChange={(e) => updateProduit(index, "nom", e.target.value)}
                        placeholder="Nom du produit"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor={`quantite-${index}`}>Quantité</Label>
                      <Input
                        id={`quantite-${index}`}
                        type="number"
                        min="1"
                        value={produit.quantite}
                        onChange={(e) => updateProduit(index, "quantite", Number.parseInt(e.target.value) || 1)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor={`prix-${index}`}>Prix unitaire (€)</Label>
                      <div className="flex space-x-2">
                        <Input
                          id={`prix-${index}`}
                          type="number"
                          step="0.01"
                          min="0"
                          value={produit.prix}
                          onChange={(e) => updateProduit(index, "prix", Number.parseFloat(e.target.value) || 0)}
                          required
                        />
                        {formData.produits.length > 1 && (
                          <Button
                            type="button"
                            onClick={() => removeProduit(index)}
                            variant="outline"
                            size="sm"
                            className="px-3"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 text-right text-sm text-gray-600">
                    Sous-total: {(produit.quantite * produit.prix).toFixed(2)} €
                  </div>
                </Card>
              ))}
            </div>

            <div className="text-right">
              <div className="text-lg font-semibold">Total: {calculateTotal().toFixed(2)} €</div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button type="submit">{commande ? "Modifier" : "Créer"} la commande</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
