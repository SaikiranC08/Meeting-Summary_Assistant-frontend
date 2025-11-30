import React from "react";

export default function SectionBox({ title, data, color }) {
  const empty =
    data === "" ||
    data === null ||
    data === undefined ||
    (Array.isArray(data) && data.length === 0);

  return (
    <div className={`section-box section-${color}`}>
      <h3 className="section-title">{title}</h3>

      {!empty ? (
        Array.isArray(data) ? (
          <ul>
            {data.map((d, idx) => (
              <li key={idx}>{d}</li>
            ))}
          </ul>
        ) : (
          <p>{data}</p>
        )
      ) : (
        <p className="empty">No data available for this section.</p>
      )}
    </div>
  );
}
