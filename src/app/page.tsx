import ReferencePage from "@/components/ReferencePage";
import MoltenScene from "@/components/MoltenScene";
import SwarmFleet from "@/components/SwarmFleet";
export default function Home() {
  return (
    <>
      <MoltenScene />
      <ReferencePage path="/" />
      <SwarmFleet />
    </>
  );
}
