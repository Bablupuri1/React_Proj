import React from "react";

export default function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between p-6 md:p-12">
      <div className="md:w-1/2 space-y-4">
        <h2 className="text-4xl font-bold text-orange-600 dark:text-orange-400">
          Welcome to Admin Dashboard
        </h2>
        <p className="text-lg">
          Manage your products, check reports, and control everything from one place.
        </p>
      </div>
      <div className="md:w-1/2 mt-6 md:mt-0">
        <img
          src="https://source.unsplash.com/600x400/?dashboard,ecommerce"
          alt="Dashboard"
          className="rounded-xl shadow-lg w-full"
        />
      </div>
    </section>
  );
}
