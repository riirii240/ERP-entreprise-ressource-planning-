"use client";

import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { ShoppingCart, Package } from "lucide-react";

interface CategoryItem {
  category: string;
  count: number;
  total_value: number;
}

interface CategoryDistributionProps {
  categoryData?: CategoryItem[];
}

export default function CategoryDistribution({ categoryData = [] }: CategoryDistributionProps) {
  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#84cc16', '#f97316'];

  const getPercentage = (count: number, total: number) => {
    if (total === 0) return 0;
    return Math.round((count / total) * 100);
  };

  const getTotalCount = () => {
    return categoryData.reduce((sum, item) => sum + item.count, 0);
  };

  const getTotalValue = () => {
    return categoryData.reduce((sum, item) => sum + item.total_value, 0);
  };

  const chartData = categoryData.map((item, index) => ({
    name: item.category,
    value: item.count,
    color: COLORS[index % COLORS.length],
    percentage: getPercentage(item.count, getTotalCount())
  }));

  if (!categoryData || categoryData.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8">
        <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
        <p>Aucune catégorie disponible</p>
        <p className="text-sm">Ajoutez des produits avec des catégories pour voir la répartition</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Pie Chart */}
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percentage }) => `${name}: ${percentage}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: any, name: string) => [
                value,
                'Produits'
              ]}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Category List */}
      <div className="space-y-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Vue d'ensemble</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-blue-600 dark:text-blue-400">Total produits:</span>
              <span className="ml-2 font-medium text-blue-900 dark:text-blue-100">{getTotalCount()}</span>
            </div>
            <div>
              <span className="text-blue-600 dark:text-blue-400">Valeur totale:</span>
              <span className="ml-2 font-medium text-blue-900 dark:text-blue-100">{getTotalValue().toFixed(2)}€</span>
            </div>
          </div>
        </div>

        {categoryData.map((item, index) => {
          const percentage = getPercentage(item.count, getTotalCount());
          return (
            <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{item.category}</span>
                </div>
                <Badge className="text-xs bg-blue-100 text-blue-800">
                  {percentage}%
                </Badge>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Nombre de produits</span>
                  <span className="font-medium text-gray-900 dark:text-white">{item.count}</span>
                </div>
                
                <Progress 
                  value={percentage} 
                  className="h-2"
                  style={{
                    '--progress-color': COLORS[index % COLORS.length]
                  } as React.CSSProperties}
                />
                
                <div className="text-xs text-gray-500">
                  Valeur: {item.total_value.toFixed(2)}€
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}