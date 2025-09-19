import React, { useState } from "react";
import Header from "../components/Header";
import DigipinMap from "../components/DigipinMap";
import { useNavigate } from "react-router-dom";
import ProfileDrawer from "../components/ProfileDrawer";
import { useTranslation } from "react-i18next";

export default function Home() {
  const [location, setLocation] = useState(null);
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const userData = {
    name: "Sachin Kushwaha",
    phone: "9876543210",
    email: "abc@xyz.com",
  };

  return (
    <div className="bg-sky-200 min-h-screen pb-28">
      <Header
        location={location}
        setLocation={setLocation}
        onUserClick={() => setDrawerOpen(true)}
      />
      <ProfileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        user={userData}
      />

      <div className="flex flex-col lg:flex-row gap-4 justify-center items-center mt-8 px-4">
        <button
          className="w-72 h-36 bg-sky-400 rounded-3xl text-4xl font-bold shadow-lg hover:bg-sky-500 transition"
          onClick={() => navigate("/bus")}
        >
          {t("Bus")}
        </button>
        <button
          className="w-72 h-36 bg-emerald-200 rounded-3xl text-3xl font-bold shadow-lg hover:bg-emerald-300 transition"
          onClick={() => navigate("/truck")}
        >
          {t("Truck")}
        </button>
      </div>

      <div className="flex flex-col items-center mt-8 px-4">
        <DigipinMap
          onCellClick={(symbol) => alert(t("Search for:") + " " + symbol)}
        />
      </div>

      <div className="mt-6 flex justify-center gap-0.5 px-4">
        <input
          className="w-80 px-4 py-2 border rounded-l-xl outline-none text-lg"
          placeholder={t("Enter destination or bus no./DIGIPIN")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="bg-indigo-400 px-6 py-2 rounded-r-xl text-white font-semibold hover:bg-indigo-500 transition"
          onClick={() => {
            fetch("http://localhost:5000/")
              .then((res) => res.json())
              .then((data) => console.log(data))
              .catch((err) => console.error(err));
          }}
        >
          🔍
        </button>
      </div>
    </div>
  );
}
