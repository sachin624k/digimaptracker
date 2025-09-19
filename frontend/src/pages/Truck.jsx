import React from "react";
import Header from "../components/Header";
import { useTranslation } from "react-i18next";

export default function Truck() {
  const { t } = useTranslation();
  return (
    <div>
      <Header location={{ name: t("Punjab") }} />
      <div className="p-8 text-center">
        <h1 className="text-3xl font-bold mb-4 text-emerald-700">{t("Truck & Lorries Section")}</h1>
        <p>{t("Show truck routes, grid, bookings, or relevant data here.")}</p>
      </div>
    </div>
  );
}
