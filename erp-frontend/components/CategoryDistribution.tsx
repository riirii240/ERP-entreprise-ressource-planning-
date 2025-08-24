"use client";

export default function CategoryDistribution() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm font-medium">Électronique</span>
        <span className="text-sm text-gray-600">35%</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm font-medium">Vêtements</span>
        <span className="text-sm text-gray-600">25%</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm font-medium">Maison</span>
        <span className="text-sm text-gray-600">20%</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm font-medium">Sport</span>
        <span className="text-sm text-gray-600">15%</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm font-medium">Autres</span>
        <span className="text-sm text-gray-600">5%</span>
      </div>
    </div>
  );
}