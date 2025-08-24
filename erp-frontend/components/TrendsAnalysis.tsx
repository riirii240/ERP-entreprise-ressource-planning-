"use client";

export default function TrendsAnalysis() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm font-medium">Ventes mensuelles</span>
        <span className="text-sm text-green-600">+23.5%</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm font-medium">Nouveaux clients</span>
        <span className="text-sm text-green-600">+18.2%</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm font-medium">Taux de conversion</span>
        <span className="text-sm text-green-600">+0.8%</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm font-medium">Satisfaction client</span>
        <span className="text-sm text-green-600">4.8/5</span>
      </div>
    </div>
  );
}