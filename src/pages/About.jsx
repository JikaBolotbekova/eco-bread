const TIMELINE = [
  { mark: '01', title: 'A starter, kept alive', text: 'Our culture has been fed daily for years — it is the only leavening agent we use, ever.' },
  { mark: '02', title: 'Slow, deliberate fermentation', text: 'Dough rests 24–48 hours in the cold, developing flavor and structure that speed cannot replicate.' },
  { mark: '03', title: 'Shaped and scored by hand', text: 'Every loaf passes through a baker\'s hands before the oven — no machines, no shortcuts.' },
  { mark: '04', title: 'Baked only to pre-order', text: 'We bake exactly what has been reserved, so nothing sits, and nothing goes to waste.' },
]

const VALUES = [
  { num: 'Ingredients', title: 'Premium & simple', text: 'Stone-ground flour, filtered water, sea salt, and time — we don\'t use anything you couldn\'t pronounce.' },
  { num: 'Process', title: 'Naturally fermented', text: 'No commercial yeast. Our wild sourdough culture does all the leavening, slowly.' },
  { num: 'Promise', title: 'No preservatives', text: 'Bread this fresh doesn\'t need to last two weeks on a shelf — it\'s gone in days, as it should be.' },
]

export default function About() {
  return (
    <>
      <section className="section section--tight">
        <div className="container about-hero">
          <div>
            <span className="eyebrow">Our story</span>
            <h1>A bakery built around one loaf, done properly</h1>
            <p>
              Eco Bread specializes in naturally fermented sourdough, made without preservatives and with premium,
              honest ingredients. What started as one starter culture on a kitchen counter grew into a small bakery
              that still bakes exactly the way it began — slowly, by hand, and only to order.
            </p>
            <p>
              We believe bread should be simple enough to list its ingredients on one hand, and taken seriously
              enough to give it the time fermentation actually needs. That's the whole philosophy.
            </p>
          </div>
          <div className="about-hero__art">
            <img
              src="https://images.unsplash.com/photo-1595546489101-8f47f7a90bd0?auto=format&fit=crop&w=1000&q=80"
              alt="Baker scoring a sourdough loaf by hand"
            />
            <img
              className="about-hero__art-2"
              src="https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=600&q=80"
              alt="Close-up of sourdough crumb texture"
            />
          </div>
        </div>
      </section>

      <section className="section section--cream-dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it's made</span>
            <h2 className="mt-0">From starter to crust</h2>
          </div>
          <div className="timeline">
            {TIMELINE.map((t) => (
              <div className="timeline-item" key={t.mark}>
                <div className="timeline-item__mark">{t.mark}</div>
                <div>
                  <h4>{t.title}</h4>
                  <p style={{ margin: 0 }}>{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">What we stand for</span>
            <h2>Three ideas, never compromised on</h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v) => (
              <div className="value-card" key={v.title}>
                <span className="value-card__num">{v.num}</span>
                <h4>{v.title}</h4>
                <p style={{ margin: 0 }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
