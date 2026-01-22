import Hero from "./components/Hero";
import TrainersBySpeciality from "./components/TrainersBySpeciality";
import TrainersNearYou from "./components/TrainersNearYou";
import Benefits from "./components/Benefits";
import LatestArticles from "./components/LatestArticles";
import Sponsors from "./components/Sponsors";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>
    <Navbar />
      <Hero />
      <TrainersBySpeciality />
      {/* <TrainersNearYou /> */}
      <Benefits />
      <LatestArticles />
      <Sponsors />
    </>
  );
}
