/** Checked against the route guards of the MedNexus backend. An empty cell means the server refuses. */
const rights = [
  { action: "Book or move an appointment", patient: "Yes", doctor: null, admin: null },
  { action: "See appointments", patient: "Own", doctor: "Own", admin: "All" },
  { action: "Open medical records", patient: "Own", doctor: "Own patients", admin: null },
  { action: "Change working hours", patient: null, doctor: "Own", admin: null },
  { action: "Approve doctors", patient: null, doctor: null, admin: "Yes" },
  { action: "Record refunds and payouts", patient: null, doctor: null, admin: "Yes" },
];

function Cell({ right }: { right: string | null }) {
  return (
    <td className="p-0.5">
      <span
        className={`flex h-14 items-center justify-center px-0.5 text-center sm:px-1 leading-tight ${
          right ? "bg-working font-semibold text-paper" : "bg-haze text-slate"
        }`}
      >
        {right ?? "No"}
      </span>
    </td>
  );
}

export function AccessTable() {
  return (
    <figure>
      <table className="w-full table-fixed border-collapse font-sans text-small max-[22.5rem]:text-[0.8125rem] sm:text-label">
        <colgroup>
          <col className="w-[34%] sm:w-[40%]" />
          <col />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th scope="col" className="text-left font-medium">
              <span className="sr-only">Action</span>
            </th>
            {["Patient", "Doctor", "Admin"].map((role) => (
              <th key={role} scope="col" className="pb-2 font-medium">
                {role}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rights.map(({ action, patient, doctor, admin }) => (
            <tr key={action}>
              <th scope="row" className="py-0.5 pr-1 text-left sm:pr-3 leading-tight font-medium">
                {action}
              </th>
              <Cell right={patient} />
              <Cell right={doctor} />
              <Cell right={admin} />
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>
        What the server allows. A doctor opens the records of a patient only with a confirmed or completed appointment.
      </figcaption>
    </figure>
  );
}
