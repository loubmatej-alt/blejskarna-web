import { contact } from "@/content/contact";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Zásady ochrany osobních údajů",
  description: "Informace o zpracování osobních údajů v poptávkovém formuláři Blejskárny Štatl.",
  path: "/ochrana-osobnich-udaju",
});

export default function PrivacyPage() {
  return <>
    <section className="page-hero compact"><div className="container"><h1>Ochrana osobních údajů</h1></div></section>
    <article className="legal container">
      <p>Tyto zásady vysvětlují, jak zpracováváme údaje odeslané prostřednictvím poptávkového formuláře Blejskárny Štatl.</p>

      <h2>Správce osobních údajů</h2>
      <p><strong>AltaSolutions s.r.o.</strong>, IČO 02267918, DIČ CZ02267918, Brno, provozující Blejskárnu Štatl. Kontaktní e-mail: <a href={`mailto:${contact.email}`}>{contact.email}</a>, provozovna: {contact.address}.</p>

      <h2>Jaké údaje zpracováváme</h2>
      <p>Zpracováváme údaje, které nám sami odešlete: jméno, telefon, e-mail, informace o vozidle, požadované službě a termínu, poznámku a případné fotografie. Technické zabezpečení formuláře může krátkodobě pracovat také s IP adresou za účelem omezení zneužití.</p>

      <h2>Účel a právní základ</h2>
      <p>Údaje z poptávky používáme k jejímu vyřízení, ověření kapacity, návrhu nebo potvrzení termínu a související komunikaci. Právním základem jsou kroky prováděné na vaši žádost před uzavřením smlouvy a případně plnění smlouvy. Pokud dobrovolně zaškrtnete souhlas s novinkami a akcemi, použijeme váš e-mail také k zasílání vlastních obchodních sdělení Blejskárny na základě tohoto souhlasu.</p>

      <h2>Doba uchování</h2>
      <p>Poptávku, související komunikaci a přiložené fotografie uchováváme nejdéle 6 měsíců od vyřízení poptávky. Pokud z poptávky vznikne objednávka, můžeme nezbytné údaje uchovávat déle v rozsahu vyžadovaném účetními, daňovými nebo jinými právními povinnostmi. Marketingový kontakt uchováváme nejdéle 6 měsíců od udělení souhlasu nebo do jeho odvolání, podle toho, co nastane dříve.</p>

      <h2>Dobrovolné novinky a akce</h2>
      <p>Souhlas se zasíláním novinek a akcí není podmínkou odeslání poptávky. Můžete jej kdykoli odvolat odpovědí na obchodní e-mail nebo zprávou na <a href={`mailto:${contact.email}`}>{contact.email}</a>. Odvoláním souhlasu není dotčena zákonnost předchozího zpracování. Každé obchodní sdělení musí obsahovat jednoduchou možnost další zasílání odmítnout.</p>

      <h2>Komu mohou být údaje zpřístupněny</h2>
      <p>Údaje zpracovává správce a jeho pověření pracovníci. Pro provoz webu a doručení e-mailu využíváme poskytovatele technických služeb Vercel a Resend, kteří vystupují jako naši zpracovatelé v rozsahu potřebném k poskytnutí těchto služeb. Údaje neprodáváme třetím stranám.</p>

      <h2>Anonymní statistiky návštěvnosti</h2>
      <p>Pro základní přehled o návštěvnosti používáme Vercel Web Analytics. Služba zpracovává agregované technické údaje, například navštívenou stránku, přibližnou zemi, typ zařízení, prohlížeč a zdroj návštěvy. Standardní měření nepoužívá cookies ani trvalé osobní identifikátory a neslouží k individuálnímu profilování návštěvníků.</p>

      <h2>Vaše práva</h2>
      <p>Máte právo požadovat přístup k osobním údajům, jejich opravu nebo výmaz, omezení zpracování a v příslušných případech přenositelnost údajů či vznést námitku. Udělený souhlas můžete kdykoli odvolat. Se žádostí se obraťte na <a href={`mailto:${contact.email}`}>{contact.email}</a>. Máte také právo podat stížnost u Úřadu pro ochranu osobních údajů na <a href="https://uoou.gov.cz/" target="_blank" rel="noreferrer">uoou.gov.cz</a>.</p>

      <h2>Automatizované rozhodování a externí obsah</h2>
      <p>Na základě odeslaných údajů neprovádíme automatizované rozhodování ani profilování. Stránka s trasou obsahuje vloženou mapu Google; při jejím načtení může společnost Google zpracovat technické údaje podle svých vlastních podmínek.</p>

      <p><small>Účinnost od 15. srpna 2026.</small></p>
    </article>
  </>;
}
