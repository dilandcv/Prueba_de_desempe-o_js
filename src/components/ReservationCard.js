import { getSession } from "@/utils";

export default function ReservationCard(reservation) {
  const user = getSession();

  const {
    id,
    workspace,
    date,
    startHour,
    endHour,
    reason,
    status,
  } = reservation;

  return `
    <article
      class="bg-white p-4 rounded-lg shadow border"
    >
      <h3 class="font-bold text-lg">
        ${workspace}
      </h3>

      <div class="mt-2 text-sm">

        <p>
          Date:
          ${date}
        </p>

        <p>
          Schedule:
          ${startHour}
          -
          ${endHour}
        </p>

        <p>
          Reason:
          ${reason}
        </p>

        <p>
          Status:
          <span class="font-semibold">
            ${status}
          </span>
        </p>

      </div>

      <div class="mt-4 flex gap-2">

        ${
          user?.role === "admin" &&
          status === "pending"
            ? `
              <button
                class="approveBtn bg-green-600 text-white px-3 py-1 rounded"
                data-id="${id}"
              >
                Approve
              </button>

              <button
                class="rejectBtn bg-red-600 text-white px-3 py-1 rounded"
                data-id="${id}"
              >
                Reject
              </button>

              <button
                class="editBtn bg-blue-600 text-white px-3 py-1 rounded"
                data-id="${id}"
              >
                Edit
              </button>

              <button
               class="deleteBtn bg-gray-700 text-white px-3 py-1 rounded"
               data-id="${id}"
              >
                Delete
              </button>
            `
            : ""
        }

        ${
          user?.role === "user" &&
          status !== "approved"
            ? `
              <button
                class="cancelBtn bg-orange-500 text-white px-3 py-1 rounded"
                data-id="${id}"
              >
                Cancel
              </button>

              <button
                class="editBtn bg-blue-600 text-white px-3 py-1 rounded"
                data-id="${id}"
              >
                Edit
              </button>
            `
            : ""
        }

      </div>

    </article>
  `;
}