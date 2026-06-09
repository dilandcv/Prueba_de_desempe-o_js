import ReservationCard from "@components/ReservationCard";
import {getReservations, approveReservation, rejectReservation, updateReservation, deleteReservation,} from "@services/reservation.service";
import { getSession } from "@/utils";
import { navigateTo } from "@/router/router";


export const homeController = async () => {
  const container = document.querySelector("#reservationsContainer");

  const user = getSession();
  
  const reservations = await getReservations();

  const filteredReservations =
  user.role === "admin"
    ? reservations
    : reservations.filter(
        (reservation) =>
          Number(reservation.userId) === Number(user.id)
      );

    container.innerHTML = container.innerHTML = filteredReservations?.length
      ? filteredReservations
          .map((reservation) => ReservationCard(reservation))
          .join("")
      : `
        <div class="w-full text-center py-8 col-span-2">
          <p class="text-slate-500">
            No hay reservas disponibles
          </p>
        </div>
      `;
    
    document.querySelectorAll(".approveBtn").forEach((button) => {
  button.addEventListener("click", async () => {
    await approveReservation(button.dataset.id);
    homeController();
  });
});

document.querySelectorAll(".rejectBtn").forEach((button) => {
  button.addEventListener("click", async () => {
    await rejectReservation(button.dataset.id);
    homeController();
  });
});

document.querySelectorAll(".cancelBtn").forEach((button) => {
  button.addEventListener("click", async () => {
    await updateReservation(
      button.dataset.id,
      {
        status: "cancelled",
      }
    );

    homeController();
  });
});

document.querySelectorAll(".deleteBtn").forEach((button) => {
  button.addEventListener("click", async () => {
    console.log("DELETE CLICK");

    const confirmed = confirm(
      "Delete this reservation?"
    );

    if (!confirmed) return;

    await deleteReservation(
      button.dataset.id
    );

    homeController();
  });
});

document.querySelectorAll(".editBtn").forEach((button) => {
  button.addEventListener("click", () => {

    localStorage.setItem(
      "editingReservationId",
      button.dataset.id
    );

    navigateTo("/create-reservation");
  });
});

};
