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
  MessageCircle,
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
  },
  {
    title: "Modèles de factures",
    description: "Collection de modèles de factures personnalisables",
    type: "ZIP",
    size: "1.2 MB",
    icon: Download,
  },
  {
    title: "API Documentation",
    description: "Guide pour les développeurs souhaitant intégrer l'API",
    type: "Web",
    size: "-",
    icon: ExternalLink,
  },
]

export default function AidePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredFAQ = faqData.filter((category) => {
    if (selectedCategory !== "all" && category.category !== selectedCategory) return false
    if (!searchTerm) return true
    return category.questions.some(
      (q) =>
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  })

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
          <HelpCircle className="h-8 w-8 text-white" />
        </div>
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Centre d'aide
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">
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

      {/* Search */}
      <Card className="glass-effect max-w-2xl mx-auto">
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Rechercher dans l'aide..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-12 text-lg bg-gray-50 dark:bg-gray-800 border-0"
            />
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-effect card-hover cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="font-semibold mb-2">Chat en direct</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Obtenez une aide immédiate de notre équipe support
            </p>
            <Button className="w-full">Démarrer le chat</Button>
          </CardContent>
        </Card>
        <Card className="glass-effect card-hover cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Phone className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="font-semibold mb-2">Support téléphonique</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Appelez-nous du lundi au vendredi de 9h à 18h
            </p>
            <Button variant="outline" className="w-full bg-transparent">
              +33 1 23 45 67 89
            </Button>
          </CardContent>
        </Card>
        <Card className="glass-effect card-hover cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Mail className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="font-semibold mb-2">Email support</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Envoyez-nous un email, nous répondons sous 24h
            </p>
            <Button 
              variant="outline" 
              className="w-full bg-transparent"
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
      <Tabs defaultValue="faq" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="faq" className="flex items-center space-x-2">
            <HelpCircle className="h-4 w-4" />
            <span>FAQ</span>
          </TabsTrigger>
          <TabsTrigger value="tutorials" className="flex items-center space-x-2">
            <Video className="h-4 w-4" />
            <span>Tutoriels</span>
          </TabsTrigger>
          <TabsTrigger value="guides" className="flex items-center space-x-2">
            <Book className="h-4 w-4" />
            <span>Guides</span>
          </TabsTrigger>
          <TabsTrigger value="resources" className="flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Ressources</span>
          </TabsTrigger>
        </TabsList>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center">
                <HelpCircle className="mr-2 h-5 w-5 text-blue-600" />
                Questions fréquemment posées
              </CardTitle>
              <CardDescription>Trouvez rapidement les réponses aux questions les plus courantes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {filteredFAQ.map((category, categoryIndex) => (
                  <div key={categoryIndex}>
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <Badge variant="outline" className="mr-2">
                        {category.category}
                      </Badge>
                      {category.questions.length} question{category.questions.length > 1 ? "s" : ""}
                    </h3>
                    <Accordion type="single" collapsible className="space-y-2">
                      {category.questions.map((item, index) => (
                        <AccordionItem
                          key={index}
                          value={`${categoryIndex}-${index}`}
                          className="border rounded-lg px-4"
                        >
                          <AccordionTrigger className="text-left hover:no-underline">
                            {item.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-gray-600 dark:text-gray-400 pb-4">
                            {item.answer}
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

        {/* Tutorials Tab */}
        <TabsContent value="tutorials" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Video className="mr-2 h-5 w-5 text-green-600" />
                Tutoriels et formations
              </CardTitle>
              <CardDescription>Apprenez à maîtriser ERP Pro avec nos tutoriels détaillés</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tutorialsData.map((tutorial, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          {tutorial.type === "video" ? (
                            <Video className="h-5 w-5 text-red-500" />
                          ) : (
                            <FileText className="h-5 w-5 text-blue-500" />
                          )}
                          <Badge variant="outline">{tutorial.difficulty}</Badge>
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="h-4 w-4 mr-1" />
                          {tutorial.duration}
                        </div>
                      </div>
                      <h3 className="font-semibold mb-2">{tutorial.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{tutorial.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Users className="h-4 w-4 mr-1" />
                          {tutorial.views} vues
                        </div>
                        <Button size="sm" variant="outline">
                          Voir <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Guides Tab */}
        <TabsContent value="guides" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="glass-effect card-hover cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold mb-2">Démarrage rapide</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Configurez votre ERP en moins de 30 minutes
                </p>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Commencer
                </Button>
              </CardContent>
            </Card>
            <Card className="glass-effect card-hover cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-xl flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold mb-2">Gestion d'équipe</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Ajoutez et gérez les utilisateurs de votre équipe
                </p>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Lire le guide
                </Button>
              </CardContent>
            </Card>
            <Card className="glass-effect card-hover cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-xl flex items-center justify-center mb-4">
                  <Star className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="font-semibold mb-2">Bonnes pratiques</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Optimisez votre utilisation d'ERP Pro
                </p>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Découvrir
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Resources Tab */}
        <TabsContent value="resources" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Download className="mr-2 h-5 w-5 text-purple-600" />
                Ressources téléchargeables
              </CardTitle>
              <CardDescription>Documents, modèles et outils pour optimiser votre utilisation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {resourcesData.map((resource, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                        <resource.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-medium">{resource.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{resource.description}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {resource.type}
                          </Badge>
                          {resource.size !== "-" && <span className="text-xs text-gray-500">{resource.size}</span>}
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Télécharger
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Contact Support */}
      <Card className="glass-effect">
        <CardContent className="p-8 text-center">
          <h3 className="text-xl font-semibold mb-2">Vous ne trouvez pas ce que vous cherchez ?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Notre équipe support est là pour vous aider. Contactez-nous et nous vous répondrons rapidement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => {
                const subject = encodeURIComponent("Support ERP Pro - Demande d'aide");
                const body = encodeURIComponent("Bonjour,\n\nJ'ai besoin d'aide avec ERP Pro.\n\nDétails de ma demande :\n\nCordialement,");
                window.open(`mailto:support@erp-pro.com?subject=${subject}&body=${body}`, '_blank');
              }}
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Contacter le support
            </Button>
            <Button 
              variant="outline"
              onClick={() => {
                const subject = encodeURIComponent("Support ERP Pro");
                const body = encodeURIComponent("Bonjour,\n\nJ'ai une question concernant ERP Pro.\n\nCordialement,");
                window.open(`mailto:support@erp-pro.com?subject=${subject}&body=${body}`, '_blank');
              }}
            >
              <Mail className="mr-2 h-4 w-4" />
              Envoyer un email
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}