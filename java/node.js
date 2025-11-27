import React, { useState } from "react";

// SmartTourism UI Prototype
// Single-file React component (Tailwind CSS classes used)
// - Default export is SmartTourismPrototype
// - Contains 5 interactive screens: Home, Itinerary, AR Explorer, Safety, Profile
// - Designed for quick prototyping and presentation (no external images required)
// - Use in a React + Tailwind project. Copy this file into a page to preview.

export default function SmartTourismPrototype() {
  const [screen, setScreen] = useState("home");
  const [itinerary, setItinerary] = useState([
    { time: "09:00", title: "Heritage Walk", place: "Old Fort" },
    { time: "12:00", title: "Local Lunch", place: "Bharat Dhaba" },
    { time: "15:00", title: "Museum Visit", place: "City Museum" },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-white text-slate-800 p-6">
      <div className="mx-auto max-w-4xl bg-white shadow-2xl rounded-2xl overflow-hidden">
        <Header onNav={setScreen} active={screen} />

        <main className="p-6">
          {screen === "home" && <HomeScreen onNavigate={setScreen} />}
          {screen === "itinerary" && (
            <ItineraryScreen itinerary={itinerary} setItinerary={setItinerary} />
          )}
          {screen === "ar" && <ARExplorerScreen />}
          {screen === "safety" && <SafetyScreen />}
          {screen === "profile" && <ProfileScreen />}
        </main>

        <Footer onNav={setScreen} active={screen} />
      </div>
    </div>
  );
}

function Header({ onNav, active }) {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-indigo-600 to-sky-500 text-white">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-semibold">SmartVoyage</h1>
          <p className="text-sm opacity-80">AI-Powered Travel Companion</p>
        </div>
      </div>

      <nav className="hidden md:flex gap-4 items-center">
        {[
          ["home", "Home"],
          ["itinerary", "Itinerary"],
          ["ar", "AR Explorer"],
          ["safety", "Safety"],
          ["profile", "Profile"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => onNav(key)}
            className={`px-3 py-2 rounded-md text-sm font-medium ${active === key ? "bg-white/20" : "hover:bg-white/10"}`}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="md:hidden">
        <select
          value={active}
          onChange={(e) => onNav(e.target.value)}
          className="rounded-md bg-white/20 px-3 py-2 text-white"
        >
          <option value="home">Home</option>
          <option value="itinerary">Itinerary</option>
          <option value="ar">AR Explorer</option>
          <option value="safety">Safety</option>
          <option value="profile">Profile</option>
        </select>
      </div>
    </header>
  );
}

function Footer({ onNav, active }) {
  return (
    <footer className="flex items-center justify-between px-6 py-3 border-t text-sm">
      <div className="flex items-center gap-4">
        <button onClick={() => onNav("home")} className={`px-3 py-2 rounded-md ${active === "home" ? "bg-indigo-50" : "hover:bg-indigo-50"}`}>Home</button>
        <button onClick={() => onNav("itinerary")} className={`px-3 py-2 rounded-md ${active === "itinerary" ? "bg-indigo-50" : "hover:bg-indigo-50"}`}>Itinerary</button>
        <button onClick={() => onNav("ar")} className={`px-3 py-2 rounded-md ${active === "ar" ? "bg-indigo-50" : "hover:bg-indigo-50"}`}>AR</button>
        <button onClick={() => onNav("safety")} className={`px-3 py-2 rounded-md ${active === "safety" ? "bg-indigo-50" : "hover:bg-indigo-50"}`}>Safety</button>
      </div>
      <div className="text-xs opacity-80">Prototype • SmartVoyage</div>
    </footer>
  );
}

function HomeScreen({ onNavigate }) {
  return (
    <section>
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-2xl font-bold">Your Personal Travel Buddy</h2>
          <p className="mt-2 text-slate-600">Personalized itineraries, AR heritage exploration, real-time safety alerts and local experiences — all in one intelligent app.</p>

          <div className="mt-4 flex gap-3">
            <button onClick={() => onNavigate("itinerary")} className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow">Plan my trip</button>
            <button onClick={() => onNavigate("ar")} className="px-4 py-2 border border-indigo-200 rounded-lg">Explore AR</button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <StatCard title="Local Gems" value="128+" />
            <StatCard title="Offline Areas" value="60+" />
            <StatCard title="Safety Zones" value="24" />
            <StatCard title="Avg. User Rating" value="4.7/5" />
          </div>
        </div>

        <div className="bg-gradient-to-tr from-indigo-50 to-sky-50 rounded-xl p-6 shadow-inner">
          <MockPhone />
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold">Why SmartVoyage?</h3>
        <ul className="mt-3 list-disc ml-6 text-slate-600">
          <li>AI-driven personalization for every traveler</li>
          <li>AR experiences that bring heritage to life</li>
          <li>Real-time crowd & safety intelligence</li>
        </ul>
      </div>
    </section>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white border rounded-lg p-3 shadow-sm">
      <div className="text-xs text-slate-500">{title}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  );
}

function MockPhone() {
  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-2xl shadow-lg p-3">
      <div className="h-64 rounded-lg overflow-hidden bg-gradient-to-br from-purple-50 to-blue-50 flex flex-col">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="text-sm font-medium">SmartVoyage</div>
          <div className="text-xs text-slate-500">12:32</div>
        </div>
        <div className="flex-1 p-4">
          <div className="bg-white rounded-lg p-3 shadow-sm">
            <div className="text-sm font-semibold">Today</div>
            <div className="mt-2 text-xs text-slate-600">Heritage Walk · Local Lunch · Museum</div>
          </div>
        </div>
        <div className="px-4 py-3 border-t text-xs text-slate-500">AR • Itinerary • Safety</div>
      </div>
    </div>
  );
}

function ItineraryScreen({ itinerary, setItinerary }) {
  return (
    <section>
      <h2 className="text-2xl font-bold">Itinerary Planner</h2>
      <p className="mt-2 text-slate-600">AI-generated plans based on your time, budget & interests. Edit easily and save offline.</p>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div>
          <div className="space-y-3">
            {itinerary.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 border rounded-lg">
                <div className="w-16 text-sm font-medium">{item.time}</div>
                <div>
                  <div className="font-semibold">{item.title}</div>
                  <div className="text-xs text-slate-500">{item.place}</div>
                </div>
                <div className="ml-auto flex gap-2">
                  <button className="px-2 py-1 text-xs border rounded">Edit</button>
                  <button
                    onClick={() => setItinerary(itinerary.filter((_, i) => i !== idx))}
                    className="px-2 py-1 text-xs bg-red-50 rounded"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-indigo-50 rounded-lg p-4">
          <h3 className="font-semibold">Add a Quick Stop</h3>
          <p className="text-xs text-slate-600 mt-2">Suggestions: Local café, Handicraft bazaar, Photo point</p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={() =>
                setItinerary([
                  ...itinerary,
                  { time: "17:00", title: "Sunset Point", place: "Hill View" },
                ])
              }
              className="px-3 py-2 bg-indigo-600 text-white rounded"
            >
              Add Sunset Point
            </button>
            <button className="px-3 py-2 border rounded">Suggest me</button>
          </div>

          <div className="mt-4 text-xs text-slate-500">Auto-save: Enabled • Offline: Available</div>
        </div>
      </div>
    </section>
  );
}

function ARExplorerScreen() {
  return (
    <section>
      <h2 className="text-2xl font-bold">AR Heritage Explorer</h2>
      <p className="mt-2 text-slate-600">Point your camera at a monument to see 3D reconstructions, historical stories and "time travel" views.</p>

      <div className="mt-6 flex gap-4">
        <div className="flex-1 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-4">
          <div className="h-56 rounded-lg bg-white/60 flex items-center justify-center">[Camera Live Feed • AR overlay]</div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <FeatureTile title="3D Reconstruction" desc="See monuments as they were centuries ago." />
            <FeatureTile title="Audio Story" desc="Narrated history in multiple languages." />
            <FeatureTile title="Before & After" desc="Compare past and present visuals." />
            <FeatureTile title="Local Tales" desc="Stories from local historians." />
          </div>
        </div>

        <aside className="w-64 bg-white border rounded-lg p-3">
          <div className="text-sm font-semibold">Scanning Tips</div>
          <ol className="mt-2 text-xs text-slate-600 list-decimal ml-5">
            <li>Move slowly around the site.</li>
            <li>Ensure good lighting for best AR performance.</li>
            <li>Tap the "Info" icons to expand stories.</li>
          </ol>

          <div className="mt-4">
            <div className="text-xs text-slate-500">Sample Artefact</div>
            <div className="mt-2 text-sm font-medium">Old Fort — 17th Century</div>
            <div className="mt-1 text-xs text-slate-500">Rebuilt virtually to show original layout.</div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function FeatureTile({ title, desc }) {
  return (
    <div className="bg-white p-3 rounded-lg shadow-sm">
      <div className="font-semibold text-sm">{title}</div>
      <div className="text-xs text-slate-500 mt-1">{desc}</div>
    </div>
  );
}

function SafetyScreen() {
  return (
    <section>
      <h2 className="text-2xl font-bold">Safety & Live Alerts</h2>
      <p className="mt-2 text-slate-600">Real-time crowd & weather alerts, emergency SOS, verified local assistance and safe-route suggestions.</p>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-white border rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center font-semibold text-red-600">SOS</div>
            <div>
              <div className="font-semibold">Emergency SOS</div>
              <div className="text-xs text-slate-500">Share location with trusted contacts & local authorities.</div>
            </div>
          </div>

          <div className="mt-4 grid gap-3">
            <AlertRow title="Crowd Density" value="Moderate" hint="Avoid peak lanes" />
            <AlertRow title="Weather" value="Light Rain" hint="Carry umbrella" />
            <AlertRow title="Safe Zone" value="City Center" hint="Verified guides available" />
          </div>
        </div>

        <div className="bg-indigo-50 rounded-lg p-4">
          <h3 className="font-semibold">Verified Helpers</h3>
          <p className="text-xs text-slate-600 mt-2">Local guides and services verified by community reviews and ID checks.</p>

          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-3 p-2 bg-white rounded">
              <div className="w-10 h-10 rounded bg-slate-200" />
              <div>
                <div className="text-sm font-medium">Ravi — Local Guide</div>
                <div className="text-xs text-slate-500">4.8 • 120 reviews</div>
              </div>
              <div className="ml-auto text-xs text-indigo-600">Request</div>
            </div>

            <div className="flex items-center gap-3 p-2 bg-white rounded">
              <div className="w-10 h-10 rounded bg-slate-200" />
              <div>
                <div className="text-sm font-medium">Anita — Homestay</div>
                <div className="text-xs text-slate-500">4.6 • 86 reviews</div>
              </div>
              <div className="ml-auto text-xs text-indigo-600">Book</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AlertRow({ title, value, hint }) {
  return (
    <div className="flex items-center gap-3 p-2 border rounded">
      <div className="w-10 text-sm font-medium">{title}</div>
      <div>
        <div className="font-semibold text-sm">{value}</div>
        <div className="text-xs text-slate-500">{hint}</div>
      </div>
    </div>
  );
}

function ProfileScreen() {
  return (
    <section>
      <h2 className="text-2xl font-bold">Profile & Settings</h2>
      <p className="mt-2 text-slate-600">Manage preferences, travel history, saved itineraries and offline data.</p>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-white border rounded-lg p-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center font-bold">RR</div>
            <div>
              <div className="font-semibold">Riyanshu Raj</div>
              <div className="text-xs text-slate-500">Traveler • 12 trips</div>
            </div>
          </div>

          <div className="mt-4 space-y-2 text-sm">
            <div>Language: English, Hindi</div>
            <div>Offline Mode: Enabled</div>
            <div>Preferred Travel Style: Cultural, Food</div>
          </div>
        </div>

        <div className="bg-indigo-50 rounded-lg p-4">
          <h3 className="font-semibold">Saved Itineraries</h3>
          <div className="mt-3 space-y-2 text-sm">
            <div className="p-2 bg-white rounded">Weekend Heritage Guide</div>
            <div className="p-2 bg-white rounded">Foodie Trail — City Center</div>
          </div>

          <div className="mt-4 text-xs text-slate-500">Sync: On • Privacy: High</div>
        </div>
      </div>
    </section>
  );
}
