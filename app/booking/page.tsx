import BookingStepper from "./_components/BookingStepper";
import PassengerDetailsHeader from "./_components/PassengerDetailsHeader";

export default function page() {
  return (
    <>
      <BookingStepper step="passengers" />
      <PassengerDetailsHeader />
    </>
  );
}
