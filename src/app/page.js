import { hero } from "../../data/hero";
import { pricingPlan } from "../../data/pricingPlan";
import API from "./components/API";
import Hero from "./components/Hero";
import PricingPlan from "./components/PricingPlan";

export default function Home() {
  return (
    <div>
      <Hero data={hero} />
      <API />
      <PricingPlan data={pricingPlan} />
    </div>
  );
}
