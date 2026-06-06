import { redirect } from "next/navigation";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

// O botão "Reservar" do site leva o cliente direto para o sistema de reservas
// (concilia): escolhe área/data/hora/pessoas e confirma. Fonte única da verdade.
export default function ReservationsRedirect() {
  redirect(site.reservationUrl);
}
