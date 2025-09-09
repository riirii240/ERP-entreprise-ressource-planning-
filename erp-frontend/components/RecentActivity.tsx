"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, ShoppingCart, FileText, CreditCard } from "lucide-react";

interface Activity {
  type: 'order' | 'invoice' | 'payment';
  title: string;
  description: string;
  amount?: number | null;
  status: string;
  time: string;
}

interface RecentActivityProps {
  activities: Activity[];
}

export default function RecentActivity({ activities }: RecentActivityProps) {
  // Utility function to safely format amounts
  const formatAmount = (amount: number | null | undefined): string => {
    if (amount === null || amount === undefined || typeof amount !== 'number') {
      return '0.00';
    }
    return amount.toFixed(2);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'order':
        return <ShoppingCart className="h-4 w-4 text-blue-600" />;
      case 'invoice':
        return <FileText className="h-4 w-4 text-purple-600" />;
      case 'payment':
        return <CreditCard className="h-4 w-4 text-green-600" />;
      case 'default':
      default:
        return <Calendar className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'livree':
      case 'payee':
        return 'bg-green-100 text-green-800';
      case 'en_attente':
      case 'brouillon':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmee':
      case 'envoyee':
        return 'bg-blue-100 text-blue-800';
      case 'annulee':
        return 'bg-red-100 text-red-800';
      case 'default':
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'livree':
        return 'Livrée';
      case 'payee':
        return 'Payée';
      case 'en_attente':
        return 'En attente';
      case 'brouillon':
        return 'Brouillon';
      case 'confirmee':
        return 'Confirmée';
      case 'envoyee':
        return 'Envoyée';
      case 'annulee':
        return 'Annulée';
      case 'default':
      default:
        return 'Inconnu';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'order':
        return 'from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-700';
      case 'invoice':
        return 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-purple-900/20 border-purple-200 dark:border-purple-700';
      case 'payment':
        return 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-green-900/20 border-green-200 dark:border-green-700';
      case 'default':
      default:
        return 'from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-gray-900/20 border-gray-200 dark:border-gray-700';
    }
  };

  if (!activities || activities.length === 0) {
    return (
      <Card className="shadow-xl border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-b border-purple-200 dark:border-purple-700">
          <CardTitle className="flex items-center space-x-2 text-purple-800 dark:text-purple-200">
            <div className="h-8 w-8 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center">
              <Calendar className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            </div>
            <span>Dernière activité</span>
          </CardTitle>
          <CardDescription className="text-purple-600 dark:text-purple-400">
            Activités récentes du système
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="text-center text-gray-500 py-8">
            <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>Aucune activité récente</p>
            <p className="text-sm">Les activités apparaîtront ici une fois que vous commencerez à utiliser le système</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-xl border-0 bg-white dark:bg-gray-800">
      <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-b border-purple-200 dark:border-purple-700">
        <CardTitle className="flex items-center space-x-2 text-purple-800 dark:text-purple-200">
          <div className="h-8 w-8 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center">
            <Calendar className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          </div>
          <span>Dernière activité</span>
        </CardTitle>
        <CardDescription className="text-purple-600 dark:text-purple-400">
          Activités récentes du système
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div 
              key={index}
              className={`flex items-start space-x-3 p-3 bg-gradient-to-r ${getActivityColor(activity.type || 'default')} rounded-lg border`}
            >
              <div className="w-2 h-2 rounded-full mt-2 bg-green-500" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  {getActivityIcon(activity.type || 'default')}
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.title || 'Activité'}</p>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{activity.description || 'Aucune description'}</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-500">{activity.time || 'Maintenant'}</p>
                  <div className="flex items-center space-x-2">
                    {activity.amount && typeof activity.amount === 'number' && activity.amount > 0 && (
                      <Badge className="text-xs bg-green-100 text-green-800">
                        {formatAmount(activity.amount)}€
                      </Badge>
                    )}
                    <Badge className={`text-xs ${getStatusColor(activity.status || 'default')}`}>
                      {getStatusLabel(activity.status || 'default')}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
