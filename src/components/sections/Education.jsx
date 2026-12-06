import education from "../../data/education";
import SectionTitle from "../ui/SectionTitle";
import TimelineItem from "../ui/TimelineItem";

export default function Education() {
  return (
    <section
      id="education"
      className="section"
      aria-labelledby="education-title"
    >
      <div className="container">
        <SectionTitle id="education-title">
          My <span className="text-primary">Education</span>
        </SectionTitle>

        {education.length > 0 ? (
          <ol className="timeline list-unstyled">
            {education.map((item) => (
              <TimelineItem key={item.id} {...item} />
            ))}
          </ol>
        ) : (
          <p className="text-center text-muted">Education details will be added soon.</p>
        )}
      </div>
    </section>
  );
}
