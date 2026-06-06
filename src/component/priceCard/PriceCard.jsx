import React from "react";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    features: [
      "1 user",
      "5 projects",
      "Basic analytics",
      "Community support",
    ],
    btn: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    features: [
      "10 users",
      "Unlimited projects",
      "Advanced analytics",
      "Priority support",
      "Team collaboration",
    ],
    btn: "Start Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/month",
    features: [
      "Unlimited users",
      "Unlimited projects",
      "Custom analytics",
      "24/7 support",
      "Dedicated manager",
      "Custom integrations",
    ],
    btn: "Contact Us",
    popular: false,
  },
];

const Card = ({ plan }) => {
  return (
    <div
      className={`relative flex flex-col gap-6 rounded-2xl p-8 shadow-lg w-80 ${
        plan.popular
          ? "bg-indigo-600 text-white scale-105 shadow-indigo-300"
          : "bg-white text-gray-800"
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-gray-900 text-sm font-semibold px-4 py-1 rounded-full">
          Most Popular
        </span>
      )}

      <div className="text-center">
        <h3 className="text-xl font-bold">{plan.name}</h3>
        <div className="mt-2">
          <span className="text-4xl font-extrabold">{plan.price}</span>
          <span className="text-sm opacity-70">{plan.period}</span>
        </div>
      </div>

      <ul className="flex flex-col gap-3">
        {plan.features.map((f, i) => (
          <li key={i} className="flex items-center gap-2 text-sm">
            <Check
              className={`w-4 h-4 ${
                plan.popular ? "text-amber-300" : "text-indigo-600"
              }`}
            />
            {f}
          </li>
        ))}
      </ul>

      <button
        className={`mt-auto w-full py-3 rounded-xl font-semibold text-sm transition cursor-pointer ${
          plan.popular
            ? "bg-white text-indigo-700 hover:bg-gray-100"
            : "bg-indigo-600 text-white hover:bg-indigo-700"
        }`}
      >
        {plan.btn}
      </button>
    </div>
  );
};

const PriceCard = () => {
  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="flex flex-col lg:flex-row gap-8 items-center">
        {plans.map((plan, i) => (
          <Card key={i} plan={plan} />
        ))}
      </div>
    </section>
  );
};

export default PriceCard;
