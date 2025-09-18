import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { useTranslation } from "react-i18next";

export default function Header({ location, setLocation, onUserClick }) {
  const [showLocationModal, setShowLocationModal] = useState(false);
  const { t } = useTranslation();
  const locations = [t("Punjab"), t("Maharashtra"), t("Delhi"), t("Karnataka")];

  return (
    <>
      <header className="sticky top-0 z-50 bg-black bg-opacity-55 backdrop-blur-md flex justify-between items-baseline p-4 shadow-md">
        <div className="flex items-center gap-2.5">
          <button
            className="text-3xl text-white"
            onClick={onUserClick}
            title={t("Show User Info")}
          >
            <FontAwesomeIcon icon={faUser} />
          </button>
          <span className="font-serif font-extrabold text-white text-indigo-100 text-4xl select-none">
            Vayo
          </span>
        </div>
        <button
          className="border px-4 py-2 rounded-lg bg-indigo-100 text-indigo-700 font-semibold hover:bg-indigo-200 transition cursor-pointer"
          onClick={() => setShowLocationModal(true)}
          title={t("Change Location")}
        >
          {location ? "📍 " + location.name : t("Location") + " >"}
        </button>
      </header>
      {showLocationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-72 shadow-lg">
            <h3 className="text-indigo-700 font-bold mb-4 text-center">{t("Select Location")}</h3>
            {locations.map((loc) => (
              <button
                key={loc}
                className="block w-full py-2 px-3 mb-2 text-left rounded hover:bg-indigo-100"
                onClick={() => {
                  setLocation({ name: loc });
                  setShowLocationModal(false);
                }}
              >
                {loc}
              </button>
            ))}
            <button
              className="mt-4 block w-full text-center text-red-600"
              onClick={() => setShowLocationModal(false)}
            >
              {t("Cancel")}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
