// Section « problème » : les questions de conception et les décisions prises,
// une ligne par question avec son numéro en grand.
//
// Props : titre, questions [{ question, reponse }] (reponse accepte du HTML simple)
import { t } from '../../i18n';

export default function Questions({ titre, questions, lang = 'fr' }) {
  return (
    <section className="pj-section" aria-labelledby="questions">
      <div className="container">
        <h2 id="questions" className="pj-titre reveal">{titre ?? t(lang).questions}</h2>
        <ol className="pj-questions list-reset">
          {questions.map((q, i) => (
            <li key={q.question} className="pj-question reveal">
              <span className="pj-question__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="pj-question__titre">{q.question}</h3>
                <p dangerouslySetInnerHTML={{ __html: q.reponse }} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
