import Stamp from '../components/Stamp.jsx'
import ClassCard from '../components/ClassCard.jsx'
import { classes } from '../data/classes.js'

export default function MasterClasses() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Learn with us</span>
          <h1>Bake alongside our bakers</h1>
          <p>
            Small-group classes held in our own bakery, from your very first starter to your first laminated
            croissant dough. Every class is hands-on and limited to a small number of seats.
          </p>
          <Stamp>Seats confirmed by registration</Stamp>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="classes-grid">
            {classes.map((c) => (
              <ClassCard item={c} key={c.id} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
