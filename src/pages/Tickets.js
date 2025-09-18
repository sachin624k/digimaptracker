import React from "react";
import Header from "../components/Header";
import { useTranslation } from "react-i18next";

export default function Tickets() {
  const { t } = useTranslation();

  return (
    <div>
      <Header location={{ name: t("Location") }} />
      <div className="p-8 text-center">
        <h1 className="text-3xl font-bold mb-4 text-gray-700">{t("My Tickets")}</h1>
        <p>{t("Display ticket booking history and future journeys here.")}</p>
      </div>
    </div>
  );
}
