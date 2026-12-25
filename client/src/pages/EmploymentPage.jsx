import smbIt from "../assets/img/mupra-smb-it.jpg";

export default function EmploymentPage() {
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">Kariera</p>
        <h1>Zaposlitev in kariera</h1>
      </section>
      <section className="wrap section split">
        <figure className="side-photo">
          <img src={smbIt} alt="Pisarniško delovno okolje v Mupri" />
        </figure>
        <div className="employment-copy">
          <h3>Pogoji zaposlitve:</h3>
          <ul>
            <li>Vsaj V/VI stopnja izobrazbe ekonomske ali tehnične smeri</li>
            <li>Vozniški izpit »B« kategorije in lasten prevoz</li>
          </ul>
          <h4>Opis delovnih nalog:</h4>
          <ul>
            <li>
              urejanje pisarniške dokumentarnega gradiva, korespondenca ni
              sodelovanje s pristojnimi institucijami, opravljanje tajniških in
              drugih administrativno tehničnih del, telefonska komunikacija,
              vodenje evidenc ter opravljanje drugih nalog po nalogu nadrejenega
              glede na potrebo delodajalca
            </li>
          </ul>
          <h4>Od kandidatov pričakujemo:</h4>
          <ul>
            <li>poznavanje informacijskih orodij MS Office, MS Word in MS Excel,</li>
            <li>delovne izkušnje na primerljivem delovnem mestu,</li>
            <li>
              izkušnje na področju opravljanja administrativnih nalog in
              upravljanja z dokumentarnim gradivom,
            </li>
            <li>obvladovanje poslovne komunikacije in poslovni bonton,</li>
            <li>
              samoorganiziranost, samoiniciativnost, timsko delo, strokovnost in
              funkcionalna usposobljenost,
            </li>
            <li>
              zavzemanje za kakovost, pripadnost in etičnost, komuniciranje
              (pričakujemo učinkovito pisno in ustno komuniciranje, razumljivo
              izražanje predlogov in mnenj, oblikovanje jasnih, jedrnatih in
              jezikovno pravilnih sporočil ter raba ustreznih komunikacijskih
              poti), natančnost, profesionalnost in veselje do dela z ljudmi
            </li>
            <li>
              Nudimo vam timsko delo v tehnološko razvitem in dinamičnem
              delovnem okolju
            </li>
          </ul>
          <h4>Prednost imajo kandidati:</h4>
          <ul>
            <li>Z delovnimi izkušnjami na podobnem delovnem mestu</li>
            <li>S formalno izobrazbo</li>
          </ul>
          <h4>Doba zaposlitve: nedoločen čas, polni delovni čas</h4>
          <h4>Poskusna delo: 6 mesecev</h4>
          <h4>
            Vašo ponudbo z dokazili in opisom dosedanjega dela pričakujemo v 15
            dneh po objavi na naslov:
            <br />
            melita.lacen@mupra.si
          </h4>
        </div>
      </section>
    </>
  );
}
