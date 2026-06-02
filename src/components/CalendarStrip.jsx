import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { fetchRaceCalendar } from "../data/calendarApi.js";

export default function CalendarStrip({ compact = false }) {
  const [races, setRaces] = useState([]);

  useEffect(() => {
    fetchRaceCalendar().then(setRaces);
  }, []);

  return (
    <section className={`calendar-strip ${compact ? "compact" : "full-calendar"}`}>
      <div className="calendar-heading">
        <p>2025 FORMULA CALENDAR</p>
        <h2>{compact ? "CALENDAR" : "FULL RACE CALENDAR"}</h2>
        <a className="calendar-link" href="/calendar">VIEW FULL CALENDAR <ArrowRight size={18} /></a>
      </div>
      <div className="race-list">
        {races.map((race) => (
          <article className="race-card" key={race.round}>
            <div className="race-topline">
              <span>{race.round}</span>
              <small>{race.date}</small>
            </div>
            <svg viewBox="0 0 130 110" role="img" aria-label={`${race.track} circuit map`}>
              <path d={race.map} />
            </svg>
            <h3>{race.track}</h3>
            <p>{race.country}</p>
            <small className="race-city">{race.city}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
