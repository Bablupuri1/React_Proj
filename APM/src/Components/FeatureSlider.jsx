import React from "react";

export default function FeatureSlider() {
  return (
    <section className="bg-gray-100 dark:bg-gray-800 p-6">
      <div className="text-center mb-4">
        <h3 className="text-2xl font-semibold mb-2">Features</h3>
        <p>Explore powerful tools in your admin panel</p>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="min-w-[250px] bg-white dark:bg-gray-700 rounded-lg p-4 shadow-md flex-shrink-0"
          >
            <h4 className="font-bold mb-2 text-orange-500 dark:text-orange-300">
              Tool {i}
            </h4>
            <p className="text-sm">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
