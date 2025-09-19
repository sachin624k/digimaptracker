import React from "react";
import Header from "../components/Header";
import { useTranslation } from "react-i18next";

export default function Bus() {
  const { t } = useTranslation();
  return (
    <div>
      <Header location={{ name: t("Punjab") }} />
      <div className="p-8 text-center">
        <h1 className="text-3xl font-bold mb-4 text-indigo-700">{t("Bus Section")}</h1>
        <p>{t("Show live bus status, routes, grid, and ticketing here (extend this page).")}</p>
      </div>
    </div>
  );
}
