"use client";

import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Package, AlertTriangle, CheckCircle } from "lucide-react";

interface StockItem {
  id: number;
  name: string;
  stock: number;
  price: number;
  stock_percentage: number;
  status: 'low' | 'medium' | 'good';
}

interface StockLevelsProps {
  stockData?: StockItem[];
}

export default function StockLevels({ stockData = [] }: StockLevelsProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'low':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'medium':
        return <Package className="h-4 w-4 text-yellow-500" />;
      case 'good':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      default:
        return <Package className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'low':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'good':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'low':
        return 'Stock faible';
      case 'medium':
        return 'Stock moyen';
      case 'good':
        return 'Stock suffisant';
      default:
        return 'Stock inconnu';
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'low':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'good':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  if (!stockData || stockData.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8">
        <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
        <p>Aucun produit en stock</p>
        <p className="text-sm">Ajoutez des produits pour voir les niveaux de stock</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {stockData.map((item) => (
        <div key={item.id} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              {getStatusIcon(item.status)}
              <span className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</span>
            </div>
            <Badge className={`text-xs ${getStatusColor(item.status)}`}>
              {getStatusLabel(item.status)}
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Stock actuel</span>
              <span className="font-medium text-gray-900 dark:text-white">{item.stock} unités</span>
            </div>
            
            <Progress 
              value={item.stock_percentage} 
              className="h-2"
              style={{
                '--progress-color': getProgressColor(item.status)
              } as React.CSSProperties}
            />
            
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Prix unitaire: {item.price.toFixed(2)}€</span>
              <span>Valeur totale: {(item.price * item.stock).toFixed(2)}€</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}