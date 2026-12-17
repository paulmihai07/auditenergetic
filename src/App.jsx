import "./App.css";
import { useState } from "react";

/* ------------------------------------------------------------------
   Pagină de prezentare – auditor energetic / certificat de performanță
   energetică (CPE). Înlocuiește textele din [paranteze pătrate] și
   datele din constantele de mai jos cu cele reale.
------------------------------------------------------------------- */

const CONTACT = {
  nume: "Iovu Irina",
  grad: "[I]",
  oras: "IASI / BACAU / VASLUI",
  telefon: "0773 395 635",
  telefonHref: "+40773395635",
  email: "irastructurehub@gmail.com",
  program: "L–V, 09:00–18:00",
  nrAtestat: "[XXXX]",
};

const SCARA = [
  { clasa: "A+", latime: 38, fundal: "#0B7A3E", text: "#FFFFFF" },
  { clasa: "A", latime: 46, fundal: "#3DAA4A", text: "#10231B" },
  { clasa: "B", latime: 54, fundal: "#8CC63F", text: "#10231B" },
  { clasa: "C", latime: 62, fundal: "#D4D93A", text: "#10231B" },
  { clasa: "D", latime: 70, fundal: "#F5C534", text: "#10231B" },
  { clasa: "E", latime: 78, fundal: "#F59A33", text: "#10231B" },
  { clasa: "F", latime: 86, fundal: "#EE6A3A", text: "#10231B" },
  { clasa: "G", latime: 94, fundal: "#C0262D", text: "#FFFFFF" },
];

const SERVICII = [
  {
    titlu: "Certificat energetic (CPE)",
    text: "Pentru apartamente și case, necesar la vânzare sau închiriere. Vizită la fața locului și document înregistrat.",
  },
  {
    titlu: "Audit energetic",
    text: "Analiză detaliată a clădirii și măsuri concrete de reducere a consumului, utilă pentru renovare sau finanțare.",
  },
  {
    titlu: "Clădiri noi și spații comerciale",
    text: "CPE la recepția construcțiilor noi, birouri, spații comerciale și clădiri de locuit colective.",
  },
];

const PASI = [
  {
    titlu: "Ne contactezi",
    text: "Îmi spui tipul și adresa imobilului; primești o ofertă clară.",
  },
  {
    titlu: "Vizită la imobil",
    text: "Măsor și verific instalațiile, anvelopa și încălzirea.",
  },
  {
    titlu: "Calcul și întocmire",
    text: "Calculez performanța și stabilesc clasa energetică.",
  },
  {
    titlu: "Primești certificatul",
    text: "CPE-ul semnat și înregistrat, în format digital și tipărit.",
  },
];

// Exemple de text – înlocuiește cu recenzii reale.
const TESTIMONIALE = [
  {
    text: "Am avut nevoie de certificat în câteva zile pentru vânzare. Totul a fost explicat clar, iar actele au fost gata la timp.",
    nume: "Popescu Ioan",
    rol: "Proprietar apartament, Iasi",
  },
  {
    text: "Pe lângă certificat, am primit recomandări concrete pentru izolație. Am știut exact de unde să începem renovarea.",
    nume: "Grigore Stefan",
    rol: "Proprietar casă, Vaslui",
  },
  {
    text: "Profesionist și punctual. Ne-a ajutat cu CPE pentru mai multe spații comerciale, fără întârzieri.",
    nume: "Busuioc Mihai",
    rol: "Administrator firmă, Bacau",
  },
];

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700;800&display=swap");

.ae {
  --accent: #0F5C3A;
  --ink: #10231B;
  --muted: #3B5247;
  --line: #DCE4DD;
  --bg: #F6F8F4;
  font-family: "Manrope", system-ui, sans-serif;
  color: var(--ink);
  background: var(--bg);
  line-height: 1.55;
}
.ae *, .ae *::before, .ae *::after { box-sizing: border-box; }
.ae h1, .ae h2, .ae h3, .ae p, .ae figure, .ae blockquote { margin: 0; }
.ae a { color: inherit; text-decoration: none; }
.ae a:hover { text-decoration: underline; }
.ae :focus-visible { outline: 3px solid #F5C534; outline-offset: 2px; }

.ae-wrap { max-width: 1200px; margin: 0 auto; padding: 0 32px; }
.ae-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding-top: 24px; padding-bottom: 24px; }
.ae-brand { font-weight: 800; font-size: 20px; letter-spacing: -0.01em; }
.ae-brand span { font-weight: 500; color: var(--muted); }
.ae-nav { display: flex; flex-wrap: wrap; gap: 24px; font-weight: 500; font-size: 15px; }

.ae-hero { display: flex; flex-wrap: wrap; gap: 56px; align-items: center; padding-top: 48px; padding-bottom: 80px; }
.ae-hero-text { flex: 1 1 480px; display: flex; flex-direction: column; gap: 24px; }
.ae-kicker { font-weight: 700; font-size: 15px; color: var(--accent); }
.ae-h1 { font-size: clamp(36px, 5vw, 56px); line-height: 1.05; letter-spacing: -0.03em; font-weight: 800; }
.ae-lead { font-size: 19px; color: var(--muted); max-width: 520px; }
.ae-actions { display: flex; flex-wrap: wrap; gap: 16px; }
.ae-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 28px; border-radius: 10px; font: inherit; font-weight: 700; cursor: pointer; border: 2px solid transparent; }
.ae-btn-primary { background: var(--accent); color: #fff; }
.ae-btn-primary:hover { background: #0B4A2F; text-decoration: none; }
.ae-btn-outline { border-color: var(--ink); color: var(--ink); }
.ae-btn-outline:hover { background: var(--ink); color: #fff; text-decoration: none; }

.ae-scale { flex: 1 1 360px; background: #fff; border: 1px solid var(--line); border-radius: 20px; padding: 32px; display: flex; flex-direction: column; gap: 8px; }
.ae-scale-title { font-weight: 800; font-size: 18px; margin-bottom: 8px; }
.ae-scale-bars { display: flex; flex-direction: column; gap: 6px; font-weight: 800; font-size: 20px; }
.ae-scale-bar { padding: 6px 14px; border-radius: 6px; }
.ae-scale-note { font-size: 14px; color: var(--muted); margin-top: 8px; }

.ae-section { padding: 80px 0; }
.ae-section-white { background: #fff; }
.ae-section-dark { background: var(--ink); color: #fff; }
.ae-h2 { font-size: clamp(30px, 4vw, 40px); letter-spacing: -0.02em; font-weight: 800; margin-bottom: 40px; }
.ae-grid { display: grid; gap: 24px; }
.ae-grid-3 { grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
.ae-grid-4 { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 32px; }

.ae-card { border: 1px solid var(--line); border-radius: 16px; padding: 28px; display: flex; flex-direction: column; gap: 10px; }
.ae-card h3 { font-size: 22px; }
.ae-card p, .ae-step p { color: var(--muted); }
.ae-step-nr { font-size: 44px; font-weight: 800; color: var(--accent); line-height: 1.1; }
.ae-step h3 { font-size: 20px; margin: 4px 0 8px; }

.ae-quote { background: #1A3A2C; border-radius: 16px; padding: 32px; display: flex; flex-direction: column; gap: 20px; }
.ae-quote blockquote { font-size: 18px; }
.ae-quote figcaption { font-size: 15px; color: #C9D8CF; }
.ae-quote strong { color: #fff; }

.ae-contact { display: flex; flex-wrap: wrap; gap: 56px; }
.ae-contact-info { flex: 1 1 360px; display: flex; flex-direction: column; gap: 16px; }
.ae-contact-info .ae-h2 { margin-bottom: 0; }
.ae-contact-info p { color: var(--muted); font-size: 18px; }
.ae-form { flex: 1 1 400px; background: #fff; border: 1px solid var(--line); border-radius: 20px; padding: 32px; display: flex; flex-direction: column; gap: 16px; }
.ae-field { display: flex; flex-direction: column; gap: 6px; font-weight: 700; font-size: 15px; }
.ae-input { min-height: 48px; padding: 0 14px; border: 1px solid #8FA399; border-radius: 8px; font: inherit; font-weight: 400; }
.ae-ok { padding: 14px; border-radius: 8px; background: #E4F2E8; color: #0B4A2F; font-weight: 700; }

.ae-footer { border-top: 1px solid var(--line); padding: 28px 32px; text-align: center; font-size: 14px; color: var(--muted); }

@media (max-width: 640px) {
  .ae-wrap { padding: 0 20px; }
  .ae-section { padding: 56px 0; }
  .ae-hero { gap: 32px; padding-bottom: 56px; }
}
`;

export default function AuditorEnergetic() {
  const [form, setForm] = useState({ nume: "", telefon: "", imobil: "" });
  const [trimis, setTrimis] = useState(false);

  const schimba = (camp) => (e) => setForm({ ...form, [camp]: e.target.value });

  const trimite = (e) => {
    e.preventDefault();
    // TODO: trimite datele către backend / serviciu de email.
    setTrimis(true);
  };

  return (
    <div className="ae">
      <title>Certificat energetic Iași, Bacău, Vaslui | eAudit</title>
      <meta
        name="description"
        content="Audit energetic și certificat energetic pentru locuințe în Iași, Bacău și Vaslui, necesar la vânzare, închiriere sau recepție. Cere o ofertă."
      />
      <style>{CSS}</style>

      <header className="ae-wrap ae-header">
        <div className="ae-brand">
          {CONTACT.nume} <span>· Auditor energetic</span>
        </div>
        <nav className="ae-nav" aria-label="Navigare principală">
          <a href="#servicii">Servicii</a>
          <a href="#proces">Cum lucrăm</a>
          <a href="#recenzii">Recenzii</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="ae-wrap ae-hero">
          <div className="ae-hero-text">
            <p className="ae-kicker">
              Auditor energetic atestat MDLPA, gradul {CONTACT.grad}
            </p>
            <h1 className="ae-h1">
              Certificatul de performanță energetică, fără drumuri în plus.
            </h1>
            <p className="ae-lead">
              Evaluez apartamente, case și spații comerciale din {CONTACT.oras}{" "}
              și îți predau CPE-ul înregistrat, gata pentru vânzare, închiriere
              sau recepție.
            </p>
            <div className="ae-actions">
              <a className="ae-btn ae-btn-primary" href="#contact">
                Cere o ofertă gratuită
              </a>
              <a
                className="ae-btn ae-btn-outline"
                href={`tel:${CONTACT.telefonHref}`}
              >
                Sună: {CONTACT.telefon}
              </a>
            </div>
          </div>

          <div className="ae-scale">
            <h2 className="ae-scale-title">Clasa energetică a clădirii tale</h2>
            <div className="ae-scale-bars">
              {SCARA.map((s) => (
                <div
                  key={s.clasa}
                  className="ae-scale-bar"
                  style={{
                    width: `${s.latime}%`,
                    background: s.fundal,
                    color: s.text,
                  }}
                >
                  {s.clasa}
                </div>
              ))}
            </div>
            <p className="ae-scale-note">
              Scara de la A+ (eficient) la G (consum ridicat), așa cum apare în
              certificat.
            </p>
          </div>
        </section>

        <section id="servicii" className="ae-section ae-section-white">
          <div className="ae-wrap">
            <h2 className="ae-h2">Servicii</h2>
            <div className="ae-grid ae-grid-3">
              {SERVICII.map((s) => (
                <article key={s.titlu} className="ae-card">
                  <h3>{s.titlu}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="proces" className="ae-section">
          <div className="ae-wrap">
            <h2 className="ae-h2">Cum lucrăm</h2>
            <ol
              className="ae-grid ae-grid-4"
              style={{ listStyle: "none", margin: 0, padding: 0 }}
            >
              {PASI.map((p, i) => (
                <li key={p.titlu} className="ae-step">
                  <div className="ae-step-nr" aria-hidden="true">
                    {i + 1}
                  </div>
                  <h3>{p.titlu}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="recenzii" className="ae-section ae-section-dark">
          <div className="ae-wrap">
            <h2 className="ae-h2">Ce spun clienții</h2>
            <div className="ae-grid ae-grid-3">
              {TESTIMONIALE.map((t, i) => (
                <figure key={i} className="ae-quote">
                  <blockquote>„{t.text}”</blockquote>
                  <figcaption>
                    <strong>{t.nume}</strong>
                    <br />
                    {t.rol}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

                 <section id="articol" className="ae-section ae-section-white">
          <article className="ae-wrap ae-article">
            <h2 className="ae-h2">
              Certificat energetic în Iași, Vaslui și Bacău: ce trebuie să știi
            </h2>
            <p>
              Vrei să vinzi un apartament sau să închiriezi o casă? Unul dintre
              documentele de care ai nevoie este certificatul energetic. Merită
              să îl pregătești din timp, înainte de tranzacție.
            </p>

            <h3>Ce este certificatul energetic?</h3>
            <p>
              Certificatul de performanță energetică arată cât de eficientă
              energetic este o clădire sau un apartament. Îl ajută pe cumpărător
              sau pe chiriaș să își facă o idee despre consum și costuri.
            </p>

            <h3>Când este obligatoriu?</h3>
            <p>Potrivit Legii nr. 372/2005, ai nevoie de el în special la:</p>
            <ul>
              <li>vânzarea unei locuințe;</li>
              <li>închirierea ei, indiferent de durată;</li>
              <li>recepția unei clădiri noi;</li>
              <li>o renovare majoră.</li>
            </ul>
            <p>
              Există și excepții, de exemplu clădirile industriale și agricole.
            </p>

            <h3>Cât este valabil?</h3>
            <p>
              Certificatul este valabil 10 ani de la data eliberării. După o
              renovare majoră care schimbă performanța energetică, poate fi
              necesar unul nou.
            </p>

            <h3>Ce riști dacă nu îl ai?</h3>
            <p>
              Anunțul de vânzare sau închiriere trebuie să includă indicatorii
              din certificat, altfel amenda este de 5.000–7.500 de lei. În plus,
              o vânzare încheiată fără ca cumpărătorul să fi primit certificatul
              poate fi anulată.
            </p>

            <h3>Cum obții un certificat energetic?</h3>
            <ol>
              <li>Alegi un auditor energetic atestat.</li>
              <li>Trimiți documentele locuinței (act de proprietate, releveu).</li>
              <li>Auditorul analizează pereții, ferestrele, încălzirea și apa caldă.</li>
              <li>Primești certificatul.</li>
            </ol>

            <h3>Certificat energetic Iași</h3>
            <p>
              Ai un apartament de vânzare sau de închiriat în Iași? Cere oferta
              înainte să publici anunțul, ca să treci datele corecte în el.
            </p>

            <h3>Certificat energetic Vaslui</h3>
            <p>
              Fie că ai un apartament în Vaslui sau o casă în județ, spune
              localitatea când ceri oferta, pentru a stabili deplasarea.
            </p>

            <h3>Certificat energetic Bacău</h3>
            <p>
              În Bacău se aplică aceleași reguli. Dacă ai deja o dată la notar,
              menționeaz-o ca să stabilim termenul de predare.
            </p>

            <h3>Întrebări frecvente</h3>
            <h4>Cine poate elibera certificatul?</h4>
            <p>Un auditor energetic atestat.</p>
            <h4>Pot folosi un certificat vechi?</h4>
            <p>
              Da, dacă este încă valabil și locuința nu a suferit modificări
              majore.
            </p>
          </article>
        </section>

        <section id="contact" className="ae-section">
          <div className="ae-wrap ae-contact">
            <div className="ae-contact-info">
              <h2 className="ae-h2">Cere o ofertă</h2>
              <p>
                Răspund în aceeași zi lucrătoare. Spune-mi tipul imobilului și
                localitatea.
              </p>
              <p style={{ color: "var(--ink)", fontWeight: 700 }}>
                {CONTACT.telefon}
                <br />
                {CONTACT.email}
                <br />
                Program: {CONTACT.program}
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="ae-footer">
        © {new Date().getFullYear()} IRA STRUCTURE HUB S.R.L · Auditor energetic
        atestat
      </footer>
    </div>
  );
}
