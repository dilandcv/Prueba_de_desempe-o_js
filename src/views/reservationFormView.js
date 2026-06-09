import { getSession } from "@/utils";
import { getReservations } from "@services/reservation.service";
import { reservationController } from "@/controllers/reservation.controller";
import Sidebar from "@/components/Sidebar";

export default function reservationFormView() {
  const editingId = localStorage.getItem("editingReservationId");

  setTimeout(() => {
    reservationController(editingId);
  });

  return `
    <div class="flex">

      ${Sidebar()}

      <main class="flex-1 p-6 bg-slate-100 min-h-screen">

        <h1 class="text-3xl font-bold mb-6">
          ${editingId ? "Edit Reservation" : "New Reservation"}
        </h1>

        <form id="reservationForm" class="bg-white p-6 rounded shadow max-w-lg">

          <input type="text" name="workspace" placeholder="Workspace"
            class="border w-full p-2 rounded mb-3" required>

          <input type="date" name="date"
            class="border w-full p-2 rounded mb-3" required>

          <input type="time" name="startHour"
            class="border w-full p-2 rounded mb-3" required>

          <input type="time" name="endHour"
            class="border w-full p-2 rounded mb-3" required>

          <textarea name="reason" placeholder="Reason"
            class="border w-full p-2 rounded mb-4" required></textarea>

          <button class="bg-green-600 text-white px-4 py-2 rounded">
            ${editingId ? "Update Reservation" : "Save Reservation"}
          </button>

        </form>

      </main>

    </div>
  `;
}