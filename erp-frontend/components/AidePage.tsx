"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  HelpCircle,
  Search,
  Book,
  Video,
  Phone,
  Mail,
  FileText,
  Download,
  ExternalLink,
  ChevronRight,
  Star,
  Clock,
  Users,
  Zap,
} from "lucide-react"
import ExportButtons from "./ExportButtons"

const faqData = [
  {
    category: "Général",
    questions: [
      {
        question: "Comment commencer avec ERP Pro ?",
        answer:
          "Pour commencer, connectez-vous avec vos identifiants et suivez le guide de démarrage rapide. Vous pouvez ajouter vos premiers produits, clients et créer votre première facture en quelques minutes.",
      },
      {
        question: "Comment réinitialiser mon mot de passe ?",
        answer:
          "Cliquez sur 'Mot de passe oublié' sur la page de connexion, entrez votre email et suivez les instructions reçues par email.",
      },
      {
        question: "Puis-je utiliser ERP Pro sur mobile ?",
        answer:
          "Oui, ERP Pro est entièrement responsive et fonctionne parfaitement sur tous les appareils mobiles et tablettes.",
      },
    ],
  },
  {
    category: "Produits",
    questions: [
      {
        question: "Comment ajouter un nouveau produit ?",
        answer:
          "Allez dans la section 'Produits', cliquez sur 'Ajouter un produit', remplissez les informations requises (nom, prix, stock) et sauvegardez.",
      },
      {
        question: "Comment gérer les niveaux de stock ?",
        answer:
          "Le système suit automatiquement les niveaux de stock. Vous pouvez définir des seuils d'alerte dans les paramètres de chaque produit.",
      },
      {
        question: "Puis-je importer mes produits en masse ?",
        answer:
          "Oui, utilisez la fonction d'import CSV dans la section Produits pour importer plusieurs produits à la fois.",
      },
    ],
  },
  {
    category: "Factures",
    questions: [
      {
        question: "Comment créer une facture ?",
        answer:
          "Allez dans 'Factures', cliquez sur 'Ajouter une facture', sélectionnez le client, ajoutez les produits et générez la facture.",
      },
      {
        question: "Puis-je personnaliser mes factures ?",
        answer:
          "Oui, vous pouvez personnaliser le design, ajouter votre logo et modifier les informations dans les paramètres.",
      },
      {
        question: "Comment envoyer une facture par email ?",
        answer:
          "Cliquez sur l'icône d'email dans la liste des factures ou utilisez le bouton 'Envoyer' dans le détail de la facture.",
      },
    ],
  },
  {
    category: "Paiements",
    questions: [
      {
        question: "Quelles méthodes de paiement sont supportées ?",
        answer: "ERP Pro supporte les cartes bancaires, virements, PayPal, chèques et paiements en espèces.",
      },
      {
        question: "Comment suivre les paiements en attente ?",
        answer:
          "Consultez le tableau de bord des paiements où vous pouvez voir tous les paiements en attente et leur statut.",
      },
    ],
  },
]

const tutorialsData = [
  {
    title: "Guide de démarrage rapide",
    description: "Apprenez les bases d'ERP Pro en 10 minutes",
    duration: "10 min",
    type: "video",
    difficulty: "Débutant",
    views: 1250,
  },
  {
    title: "Gestion avancée des stocks",
    description: "Optimisez votre gestion des stocks avec les fonctionnalités avancées",
    duration: "15 min",
    type: "article",
    difficulty: "Intermédiaire",
    views: 890,
  },
  {
    title: "Automatisation des factures",
    description: "Configurez l'automatisation pour gagner du temps",
    duration: "12 min",
    type: "video",
    difficulty: "Avancé",
    views: 654,
  },
  {
    title: "Rapports et analytics",
    description: "Créez des rapports personnalisés pour votre business",
    duration: "18 min",
    type: "article",
    difficulty: "Intermédiaire",
    views: 432,
  },
]

const resourcesData = [
  {
    title: "Guide utilisateur complet",
    description: "Documentation complète de toutes les fonctionnalités",
    type: "PDF",
    size: "2.5 MB",
    icon: FileText,
    downloadUrl: "http://localhost:8000/api/public/resources/user-guide",
    action: "download"
  },
  {
    title: "Modèles de factures",
    description: "Collection de modèles de factures personnalisables",
    type: "ZIP",
    size: "1.2 MB",
    icon: Download,
    downloadUrl: "http://localhost:8000/api/public/resources/invoice-templates",
    action: "download"
  },
  {
    title: "API Documentation",
    description: "Guide pour les développeurs souhaitant intégrer l'API",
    type: "Web",
    size: "-",
    icon: ExternalLink,
    downloadUrl: "http://localhost:8000/api/public/resources/api-documentation",
    action: "view"
  },
]

export default function AidePage() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredFAQ = faqData.filter((category) => {
    if (selectedCategory !== "all" && category.category !== selectedCategory) return false
    return true
  })

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-6">
        <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 rounded-3xl flex items-center justify-center mx-auto shadow-2xl">
          <HelpCircle className="h-10 w-10 text-white" />
        </div>
        <div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-500 bg-clip-text text-transparent">
            Centre d'aide
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-3 text-xl">
            Trouvez rapidement les réponses à vos questions
          </p>
        </div>
        <div className="flex justify-center">
          <ExportButtons 
            data={faqData.flatMap(category => 
              category.questions.map(q => ({
                "Catégorie": category.category,
                "Question": q.question,
                "Réponse": q.answer
              }))
            )}
            filename="aide-faq"
          />
        </div>
      </div>



      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-white to-emerald-50 dark:from-slate-900 dark:to-emerald-900/20 border-emerald-200 dark:border-emerald-700 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:scale-[1.02]">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
              <Phone className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">Support téléphonique</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 text-base">
              Appelez-nous du lundi au vendredi de 9h à 18h
            </p>
            <div className="space-y-3">
              <Button 
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl py-3 text-base font-medium"
                onClick={() => {
                  // Ouvrir l'application téléphone ou composer le numéro
                  window.location.href = 'tel:+212661234567';
                }}
              >
                <Phone className="mr-2 h-4 w-4" />
                +212 66 12 34 56 7
              </Button>
              <Button 
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl py-3 text-base font-medium"
                onClick={() => {
                  // Ouvrir WhatsApp avec le numéro marocain
                  const phoneNumber = '212661234567';
                  const message = encodeURIComponent("Bonjour, j'ai besoin d'aide avec ERP Pro.");
                  window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
                }}
              >
                <div className="mr-2 h-4 w-4 bg-white rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                WhatsApp
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-white to-purple-50 dark:from-slate-900 dark:to-purple-900/20 border-purple-200 dark:border-purple-700 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:scale-[1.02]">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
              <Mail className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">Email support</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 text-base">
              Envoyez-nous un email, nous répondons sous 24h
            </p>
            <Button 
              className="w-full bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl py-3 text-base font-medium"
              onClick={() => {
                const subject = encodeURIComponent("Support ERP Pro");
                const body = encodeURIComponent("Bonjour,\n\nJ'ai besoin d'aide avec ERP Pro.\n\nCordialement,");
                window.open(`mailto:support@erp-pro.com?subject=${subject}&body=${body}`, '_blank');
              }}
            >
              support@erp-pro.com
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="faq" className="space-y-8">
        <TabsList className="grid w-full grid-cols-2 bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 p-2 rounded-2xl shadow-lg">
          <TabsTrigger value="faq" className="flex items-center space-x-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 rounded-xl py-3 px-4">
            <HelpCircle className="h-5 w-5" />
            <span className="font-medium">FAQ</span>
          </TabsTrigger>
          <TabsTrigger value="guides" className="flex items-center space-x-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-violet-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 rounded-xl py-3 px-4">
            <Book className="h-5 w-5" />
            <span className="font-medium">Guides</span>
          </TabsTrigger>
        </TabsList>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="space-y-8">
          <Card className="bg-gradient-to-br from-white to-emerald-50 dark:from-slate-900 dark:to-emerald-900/20 border-emerald-200 dark:border-emerald-700 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30 border-b border-emerald-200 dark:border-emerald-700">
              <CardTitle className="flex items-center text-2xl font-bold text-slate-900 dark:text-slate-100">
                <div className="h-8 w-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center mr-3 shadow-lg">
                  <HelpCircle className="h-5 w-5 text-white" />
                </div>
                Questions fréquemment posées
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400 text-lg">
                Trouvez rapidement les réponses aux questions les plus courantes
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-8">
                {filteredFAQ.map((category, categoryIndex) => (
                  <div key={categoryIndex} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-bold mb-6 flex items-center text-slate-900 dark:text-slate-100">
                      <Badge className="mr-4 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-0 shadow-md text-sm font-medium">
                        {category.category}
                      </Badge>
                      <span className="text-slate-700 dark:text-slate-300">
                        {category.questions.length} question{category.questions.length > 1 ? "s" : ""}
                      </span>
                    </h3>
                    <Accordion type="single" collapsible className="space-y-3">
                      {category.questions.map((item, index) => (
                        <AccordionItem
                          key={index}
                          value={`${categoryIndex}-${index}`}
                          className="border border-slate-200 dark:border-slate-600 rounded-xl overflow-hidden hover:shadow-md transition-all duration-200"
                        >
                          <AccordionTrigger className="text-left hover:no-underline p-4 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-colors">
                            <span className="font-semibold text-slate-800 dark:text-slate-200 text-base">
                              {item.question}
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4 bg-slate-50 dark:bg-slate-800/50">
                            <p className="text-slate-600 dark:text-slate-400 pt-2 leading-relaxed">
                              {item.answer}
                            </p>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>



        {/* Guides Tab */}
        <TabsContent value="guides" className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-white to-blue-50 dark:from-slate-900 dark:to-blue-900/20 border-blue-200 dark:border-blue-700 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:scale-[1.02]">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">Démarrage rapide</h3>
                <div className="text-slate-600 dark:text-slate-400 mb-6 text-sm space-y-2 text-left">
                  <p className="font-medium">Configuration initiale :</p>
                  <ul className="space-y-1 text-xs">
                    <li>• Créer votre premier produit</li>
                    <li>• Ajouter un client</li>
                    <li>• Générer une facture</li>
                    <li>• Configurer les taxes</li>
                  </ul>
                  <p className="text-xs text-slate-500 mt-2">Durée estimée : 15-20 min</p>
                </div>

              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-white to-emerald-50 dark:from-slate-900 dark:to-emerald-900/20 border-emerald-200 dark:border-emerald-700 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:scale-[1.02]">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">Gestion d'équipe</h3>
                <div className="text-slate-600 dark:text-slate-400 mb-6 text-sm space-y-2 text-left">
                  <p className="font-medium">Fonctionnalités :</p>
                  <ul className="space-y-1 text-xs">
                    <li>• Créer des comptes utilisateurs</li>
                    <li>• Définir les rôles et permissions</li>
                    <li>• Gérer l'accès aux modules</li>
                    <li>• Suivre l'activité de l'équipe</li>
                  </ul>
                  <p className="text-xs text-slate-500 mt-2">Sécurité et contrôle d'accès</p>
                </div>

              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-white to-purple-50 dark:from-slate-900 dark:to-purple-900/20 border-purple-200 dark:border-purple-700 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:scale-[1.02]">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">Bonnes pratiques</h3>
                <div className="text-slate-600 dark:text-slate-400 mb-6 text-sm space-y-2 text-left">
                  <p className="font-medium">Optimisations recommandées :</p>
                  <ul className="space-y-1 text-xs">
                    <li>• Sauvegardes automatiques</li>
                    <li>• Gestion des stocks optimisée</li>
                    <li>• Rapports personnalisés</li>
                    <li>• Intégrations avancées</li>
                  </ul>
                  <p className="text-xs text-slate-500 mt-2">Performance et efficacité</p>
                </div>

              </CardContent>
            </Card>
          </div>
        </TabsContent>


      </Tabs>

      {/* Contact Support */}
      <Card className="bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 border-slate-200 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300">
        <CardContent className="p-10 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-slate-500 to-gray-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Mail className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Vous ne trouvez pas ce que vous cherchez ?
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg max-w-2xl mx-auto">
            Notre équipe support est là pour vous aider. Contactez-nous et nous vous répondrons rapidement.
          </p>
          <div className="flex justify-center">
            <Button 
              className="bg-gradient-to-r from-slate-600 to-gray-700 hover:from-slate-700 hover:to-gray-800 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl py-4 px-8 text-lg font-medium"
              onClick={() => {
                const subject = encodeURIComponent("Support ERP Pro - Demande d'aide");
                const body = encodeURIComponent("Bonjour,\n\nJ'ai besoin d'aide avec ERP Pro.\n\nDétails de ma demande :\n\nCordialement,");
                const mailtoLink = `mailto:support@erp-pro.com?subject=${subject}&body=${body}`;
                
                // Ouvrir le lien mailto qui lancera le client email par défaut (Gmail, Outlook, etc.)
                window.location.href = mailtoLink;
              }}
            >
              <Mail className="mr-3 h-5 w-5" />
              Envoyer un email
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}