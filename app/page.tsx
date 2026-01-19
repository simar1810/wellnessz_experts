import Hero from "./components/Hero";
import TrainersBySpeciality from "./components/TrainersBySpeciality";
import TrainersNearYou from "./components/TrainersNearYou";
import Benefits from "./components/Benefits";
import LatestArticles from "./components/LatestArticles";
import Sponsors from "./components/Sponsors";

export default function Home() {
  return (
    <>
      <Hero />
      <TrainersBySpeciality />
      <TrainersNearYou />
      <Benefits />
      <LatestArticles />
      <Sponsors />
    </>
  );
}
