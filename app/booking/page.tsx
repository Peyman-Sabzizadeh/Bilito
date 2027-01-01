import BookingStepper from "./_components/BookingStepper";
import PassengerDetailsHeader from "./_components/PassengerDetailsHeader";
import PassengerForm from "./_components/PassengerForm";

export default function page() {
  return (
    <>
      <BookingStepper step="passengers" />
      <PassengerDetailsHeader />
      <PassengerForm />
    </>
  );
}
