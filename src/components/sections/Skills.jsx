import skills from "../../data/skills";
import SectionTitle from "../ui/SectionTitle";

const CATEGORY_ORDER = ["Backend", "Languages", "Frontend", "Tools"];

const groups = CATEGORY_ORDER.map((category) => ({
  category,
  items: skills.filter((skill) => skill.category === category),
})).filter((group) => group.items.length > 0);

export default function Skills() {
  return (
    <section
      id="skills"
      className="section section--alt"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <SectionTitle id="skills-title">
          Skills &amp; <span className="text-primary">Abilities</span>
        </SectionTitle>

        <div className="row g-4">
          {groups.map(({ category, items }) => (
            <div className="col-sm-6 col-lg-3" key={category}>
              <div className="skill-group">
                <h3 className="skill-group__title">{category}</h3>
                <ul className="skill-group__list">
                  {items.map(({ name }) => (
                    <li key={name} className="skill-group__chip">
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
