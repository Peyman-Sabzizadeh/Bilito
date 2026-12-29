import Container from "@/_components/Container";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "مشخصات مسافران",
  description:
    "اطلاعات مسافران را وارد کنید و مراحل خرید بلیت هواپیما را ادامه دهید.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Container>{children}</Container>;
}
