import React from "react";

export default function Footer() {
  return (
    <footer className="bg-orange-500 dark:bg-orange-700 text-white p-6 mt-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between">
        <div>
          <h5 className="font-bold mb-2">AdminProductManagement</h5>
          <p className="text-sm">Managing everything easily & securely.</p>
        </div>
        <div className="mt-4 md:mt-0">
          <p className="text-sm">&copy; 2025 All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
