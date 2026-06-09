import {createReservation, updateReservation,getReservations,} from "@/services/reservation.service";
import { getSession } from "@/utils";
import { navigateTo } from "@/router/router";

export const reservationController = async (
  editingId
) => {
  const form = document.querySelector(
    "#reservationForm"
  );

  if (!form) return;

 
  if (editingId) {
    const reservations =
      await getReservations();

    const reservation =
      reservations.find(
        (r) =>
          Number(r.id) ===
          Number(editingId)
      );

    if (reservation) {
      form.workspace.value =
        reservation.workspace;

      form.date.value =
        reservation.date;

      form.startHour.value =
        reservation.startHour;

      form.endHour.value =
        reservation.endHour;

      form.reason.value =
        reservation.reason;
    }
  }

  form.addEventListener(
    "submit",
    async (e) => {
      e.preventDefault();

      const user = getSession();

      const reservationData = {
        userId: Number(user.id),
        workspace:
          form.workspace.value,
        date: form.date.value,
        startHour:
          form.startHour.value,
        endHour:
          form.endHour.value,
        reason:
          form.reason.value,
      };

      try {
        if (editingId) {
          await updateReservation(
            editingId,
            reservationData
          );

          localStorage.removeItem(
            "editingReservationId"
          );

          alert(
            "Reservation updated"
          );
        } else {
          await createReservation({
            ...reservationData,
            status: "pending",
          });

          alert(
            "Reservation created successfully"
          );
        }

        navigateTo("/home");
      } catch (error) {
        console.error(error);

        alert(
          "Error saving reservation"
        );
      }
    }
  );
};