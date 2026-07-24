import { useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Overview } from "./components/Overview";
import { MasterPlan } from "./components/MasterPlan";
import { VillaTypes } from "./components/VillaTypes";
import { Amenities } from "./components/Amenities";
import { Gallery } from "./components/Gallery";
import { Enquire } from "./components/Enquire";
import { Footer } from "./components/Footer";
import { villaUnits } from "./data/sylvanor";

function App() {
  const [activeUnitId, setActiveUnitId] = useState(villaUnits[0].id);

  function selectFromSitePlan(unitId: string) {
    setActiveUnitId(unitId);
    document.getElementById("villas")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <Nav />
      <Hero />
      <Overview />
      <MasterPlan activeUnitId={activeUnitId} onSelectUnit={selectFromSitePlan} />
      <VillaTypes activeId={activeUnitId} onSelect={setActiveUnitId} />
      <Amenities />
      <Gallery />
      <Enquire />
      <Footer />
    </>
  );
}

export default App;
