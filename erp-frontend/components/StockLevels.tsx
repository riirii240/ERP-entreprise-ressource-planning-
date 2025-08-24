"use client";

export default function StockLevels() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm font-medium">Ordinateur portable</span>
        <span className="text-sm text-gray-600">15 en stock</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm font-medium">Souris sans fil</span>
        <span className="text-sm text-gray-600">45 en stock</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm font-medium">Clavier mécanique</span>
        <span className="text-sm text-gray-600">8 en stock</span>
      </div>
    </div>
  );
}