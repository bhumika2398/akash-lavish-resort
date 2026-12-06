import { Arrival, Doorway, OneDay, Place, Rate, Stays } from "@/components/estate/Home";
import { Pastimes } from "@/components/estate/Pastimes";

export default function HomePage() {
  return (
    <>
      <Arrival />
      <Place />
      <Doorway />
      <Stays />
      <OneDay />
      <Pastimes />
      <Rate />
    </>
  );
}
