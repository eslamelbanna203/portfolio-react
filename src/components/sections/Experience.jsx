import experience from "../../data/experience";
import SectionTitle from "../ui/SectionTitle";
import TimelineItem from "../ui/TimelineItem";

export default function Experience() {
  return (
    <section
      id="experience"
      className="section section--alt"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <SectionTitle id="experience-title">
          My <span className="text-primary">Experience</span>
        </SectionTitle>

        {experience.length > 0 ? (
          <ol className="timeline list-unstyled">
            {experience.map((item) => (
              <TimelineItem key={item.id} {...item} />
            ))}
          </ol>
        ) : (
          <p className="text-center text-muted">Experience details will be added soon.</p>
        )}
      </div>
    </section>
  );
}
