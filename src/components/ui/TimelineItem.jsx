export default function TimelineItem({ title, subtitle, period, description }) {
  return (
    <li className="timeline__item">
      <p className="timeline__period">{period}</p>
      <h3 className="timeline__title">{title}</h3>
      <p className="timeline__subtitle">{subtitle}</p>
      {description && <p className="timeline__text">{description}</p>}
    </li>
  );
}
