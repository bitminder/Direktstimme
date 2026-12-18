// Gemeinsame Quelle für Liste, Detailansicht und Vergleich.
// Die Reihenfolge der rein illustrativen Zahlen ist Ja, Nein, Enthaltung, Unentschlossen.
const THEMEN = [
  {
    id: 'mieten', category: 'Wohnen', icon: 'home', type: 'Gesetz',
    title: 'Sollen Mieterhöhungen im geregelten Wohnbereich gedeckelt werden?',
    summary: 'Bei bestimmten Mietverträgen steigt die Miete mit der Inflation. Für den geregelten Wohnbereich sieht der Vorschlag Obergrenzen von 1 % im Jahr 2026 und 2 % im Jahr 2027 vor. Es geht um die jährliche Anpassung, nicht um die Höhe der Anfangsmiete.',
    pro: ['Haushalte könnten ihre Wohnkosten für die kommenden zwei Jahre besser planen.', 'Bei hoher Inflation würde die Miete langsamer steigen als das allgemeine Preisniveau.'],
    con: ['Steigende Kosten für die Erhaltung eines Hauses könnten schwerer zu decken sein.', 'Haushalte außerhalb des geregelten Bereichs hätten von dieser Grenze keinen direkten Vorteil.'],
    demo: [155, 94, 13, 18],
    nr: { date: '11.12.2025', yes: true, subject: '5. Mietrechtliches Inflationslinderungsgesetz', detail: 'Die Obergrenzen sind Teil des Beschlusses. Das Gesetz regelt auch die Mindestdauer befristeter Mietverträge. Die Abstimmung galt dem gesamten Paket.' },
    sources: [['Regierungsvorlage 269 d. B. · XXVIII. GP', 'gegenstand/XXVIII/I/269'], ['Hintergrund zur Mietanpassung', 'aktuelles/pk/jahr_2025/pk1171']]
  },
  {
    id: 'verkehr', category: 'Verkehr', icon: 'bus', type: 'Gesetz',
    title: 'Sollen Gemeinden leichter Tempo 30 vor Schulen einführen können?',
    summary: 'Im Ortsgebiet sollen Gemeinden eine geringere Höchstgeschwindigkeit vor Schulen und ähnlichen Einrichtungen leichter anordnen können. Sie muss geeignet sein, die Sicherheit von Menschen zu Fuß oder auf dem Rad zu erhöhen. Ein allgemeines Tempolimit für den ganzen Ort ist damit nicht verbunden.',
    pro: ['Gemeinden können auf gefährliche Stellen an Schulwegen gezielter reagieren.', 'Geringere Geschwindigkeiten geben Verkehrsteilnehmenden mehr Zeit zum Reagieren.'],
    con: ['Viele wechselnde Tempolimits können die Orientierung erschweren.', 'Auch Busse und Lieferfahrzeuge wären von längeren Fahrzeiten auf diesen Abschnitten betroffen.'],
    demo: [128, 88, 9, 15],
    nr: {date: '17.04.2024', yes: true, subject: '35. Novelle der Straßenverkehrsordnung', detail: 'Die Erleichterung ist Teil der Novelle. Sie enthält zusätzlich Regeln zur Geschwindigkeitsüberwachung. Der Nationalrat stimmte über die gesamte Novelle ab.'},
    sources: [['Initiativantrag 3975/A · XXVII. GP', 'gegenstand/XXVII/A/3975'], ['Hintergrund zu Tempo 30 im Ort', 'aktuelles/pk/jahr_2024/pk0374']]
  },
  {
    id: 'reparatur', category: 'Umwelt', icon: 'tool', type: 'Antrag',
    title: 'Soll die Geräte-Retter-Prämie im Umfang des früheren Reparaturbonus weiterlaufen?',
    summary: 'Der Antrag fordert die Bundesregierung auf, die Förderung im Umfang des früheren Reparaturbonus fortzuführen. Dafür soll die Befreiung von der Normverbrauchsabgabe (NoVA) für leichte Nutzfahrzeuge und Pick-ups entfallen. Bei dieser Frage geht es um die Förderung samt dieser Finanzierung.',
    pro: ['Eine Förderung kann die Reparatur eines Geräts im Vergleich zum Neukauf attraktiver machen.', 'Lokale Reparaturbetriebe könnten mehr Aufträge erhalten.'],
    con: ['Die vorgeschlagene Finanzierung könnte die Anschaffung von Nutzfahrzeugen verteuern.', 'Fördergeld könnte auch an Personen gehen, die ihr Gerät ohnehin reparieren lassen würden.'],
    demo: [114, 101, 11, 24],
    nr: {date: '10.07.2026', yes: false, subject: 'Entschließungsantrag 206/UEA', detail: 'Der Antrag auf Fortführung mit dieser Gegenfinanzierung fand keine Mehrheit. Daraus folgt keine Entscheidung über alle anderen Varianten einer Reparaturförderung.'},
    sources: [['Entschließungsantrag 206/UEA · XXVIII. GP','gegenstand/XXVIII/UEA/206'],['Originalantrag mit Finanzierungsvorschlag (PDF)','dokument/XXVIII/UEA/206/imfname_1771379.pdf']]
  },
  {
    id: 'plattform', category: 'Arbeit', icon: 'case', type: 'Entwurf',
    title: 'Sollen Arbeitsplattformen Prüfanträge nach Kontosperren binnen zwei Wochen beantworten müssen?',
    summary: 'Wenn eine automatisierte Entscheidung oder Empfehlung zu einer Kontosperre beiträgt, sollen Betroffene eine Überprüfung verlangen können. Der Entwurf verlangt eine unverzügliche, schriftlich begründete Antwort spätestens zwei Wochen nach Eingang. Es geht um die Antwort auf den Prüfantrag, nicht um eine automatische Freischaltung.',
    pro: ['Eine feste Höchstfrist macht den Ablauf für Betroffene planbarer.', 'Eine schriftliche Antwort erleichtert es, die Begründung nachzuvollziehen.'],
    con: ['Zwei Wochen können lang sein, wenn der Verdienst vom Konto abhängt.', 'Bei komplizierten Fällen könnte die Frist zu einer oberflächlichen Prüfung führen.'],
    demo: [82, 61, 13, 24],
    nr: null,
    pending: 'Der Vorschlag steht in § 11 des Entwurfs zum Plattformarbeitsgesetz. Zum Quellenstand liegt hier noch keine Entscheidung des Nationalrats vor.',
    sources: [['Ministerialentwurf 171/ME · XXVIII. GP', 'gegenstand/XXVIII/ME/171'], ['Entwurfstext · § 11 Abs. 4 und 5','dokument/XXVIII/ME/171/fnameorig_1794764.html']]
  },
  {
    id: 'leerstand', category: 'Wohnen', icon: 'building', type: 'Verfassungsgesetz',
    title: 'Sollen Bundesländer mehr Spielraum bei Leerstandsabgaben haben?',
    summary: 'Die Frage betrifft die Zuständigkeit für Abgaben auf ungenutzte oder wenig genutzte Wohnungen. Die Länder sollen über Art und Höhe solcher Abgaben weitgehend selbst entscheiden können. Eine österreichweit einheitliche Abgabe ist nicht Gegenstand der Frage.',
    pro: ['Länder können unterschiedliche Wohnsituationen vor Ort berücksichtigen.', 'Eine regional angepasste Abgabe könnte die Vermietung leerstehender Wohnungen attraktiver machen.'],
    con: ['Unterschiedliche Landesregeln können die Orientierung erschweren.', 'Für Sanierungen oder Erbfälle können zusätzliche Nachweise und Ausnahmen nötig werden.'],
    demo: [91, 122, 18, 19],
    nr: {date: '17.04.2024', yes: true, subject: 'Änderung des Bundes-Verfassungsgesetzes', detail: 'Die Verfassungsänderung erweitert die Zuständigkeit der Länder für Abgaben auf nicht oder wenig genutzte Wohnungen. Über einen bestimmten Geldbetrag wurde dabei nicht abgestimmt.'},
    sources: [['Initiativantrag 3944/A · XXVII. GP','gegenstand/XXVII/A/3944'],['Hintergrund zur Zuständigkeit der Länder','aktuelles/pk/jahr_2024/pk0371']]
  },
  {
    id: 'bildung', category: 'Bildung', icon: 'book', type: 'Gesetz',
    title: 'Soll die Sommerschule für Schülerinnen und Schüler mit außerordentlichem Status in der Deutschförderung verpflichtend sein?',
    summary: 'Der Vorschlag sieht ab Sommer 2026 verpflichtenden Deutschunterricht in der Sommerschule für Schülerinnen und Schüler mit außerordentlichem Status in der Deutschförderung vor. Die Frage bezieht sich nur auf diese Gruppe.',
    pro: ['Die zusätzliche Lernzeit kann helfen, Sprachkenntnisse über den Sommer zu festigen.', 'Eine verpflichtende Teilnahme erreicht auch Kinder, die sich für ein freiwilliges Angebot nicht anmelden würden.'],
    con: ['Eine einheitliche Pflicht berücksichtigt individuelle Lernfortschritte nur begrenzt.', 'Familien und Schulen müssen Betreuung, Anreise und Personal auch in den Ferien organisieren.'],
    demo: [107, 103, 14, 16],
    nr: {date: '21.01.2026', yes: true, subject: 'Änderung mehrerer Schulgesetze', detail: 'Die Pflicht zur Sommerschule ist Teil des Beschlusses. Die Abstimmung umfasste auch weitere Änderungen, etwa zur Schulautonomie.'},
    sources: [['Regierungsvorlage 368 d. B. · XXVIII. GP','gegenstand/XXVIII/I/368'],['Hintergrund zur Sommerschule','aktuelles/pk/jahr_2026/pk0032']]
  },
  {
    id: 'orf', category: 'Medien', icon: 'radio', type: 'Antrag',
    title: 'Soll der ORF-Beitrag durch eine Finanzierung aus dem Bundesbudget ersetzt werden?',
    summary: 'Der Antrag zielt darauf ab, den gesonderten Beitrag abzuschaffen und den ORF aus dem allgemeinen Bundesbudget zu finanzieren. Damit würde sich der Finanzierungsweg ändern. Über die Höhe einzelner Programmausgaben wird hier nicht abgestimmt.',
    pro: ['Für Beitragspflichtige würde die gesonderte Zahlung entfallen.', 'Der Aufwand für eine eigene Beitragseinhebung könnte sinken.'],
    con: ['Budgetverhandlungen könnten die langfristige Finanzplanung des ORF beeinflussen.', 'Die Finanzierung würde im Bundesbudget mit anderen Aufgaben um Mittel konkurrieren.'],
    demo: [97, 112, 16, 15],
    nr: {date: '27.03.2025', yes: false, subject: 'Entschließungsantrag 80/A(E)', detail: 'Der Nationalrat nahm den ablehnenden Ausschussbericht an. Der Vorschlag zur Abschaffung des Beitrags fand damit keine Mehrheit.'},
    sources: [['Entschließungsantrag 80/A(E) · XXVIII. GP','gegenstand/XXVIII/A/80'],['Bericht über die Nationalratssitzung','aktuelles/pk/jahr_2025/pk0203']]
  }
];

// Aktuelle Sachfragen: keine erfundenen Stimmen, nur die eigene Auswahl.
THEMEN.unshift(
  {
    id:'social-media-2026',category:'Digitales',icon:'radio',type:'Volksbegehren',
    title:'Soll die Nutzung kommerzieller sozialer Netzwerke für Unter-16-Jährige verboten werden?',
    summary:'Ein beim BMI registriertes Volksbegehren fordert ein gesetzliches Mindestalter von 16 Jahren für kommerzielle soziale Netzwerke sowie verpflichtende Alterskontrollen durch deren Anbieter. Direktstimme fragt unverbindlich nach deiner Position.',
    pro:['Eine Altersgrenze kann die frühe Konfrontation mit bestimmten Online-Risiken verringern.','Anbieter wären stärker für die Einhaltung des Mindestalters verantwortlich.'],
    con:['Jugendliche könnten auch nützliche soziale Kontakte und Informationsangebote verlieren.','Alterskontrollen können zusätzliche Datenschutzrisiken oder Umgehungsversuche mit sich bringen.'],
    demo:[0,0,0,0],nr:null,pending:'Registriertes Volksbegehren, kein hier hinterlegter Nationalratsbeschluss. Die amtliche Unterstützung ist separat über das BMI möglich.',
    sources:[['Offizielle BMI-Liste der Volksbegehren','https://www.bmi.gv.at/411/'],['Originaltext des Volksbegehrens (PDF)','https://www.bmi.gv.at/411/files/registrierte_volksbegehren/bf_text_social_media_verbot_fuer_unter_16_jaehrige_03072025.pdf']]
  },
  {
    id:'sozialhilfe-2026', category:'Soziales', icon:'vote', type:'Gesetz',
    title:'Soll die volle Sozialhilfe für arbeitsfähige Beziehende an die Erfüllung von Vorgaben geknüpft sein?',
    summary:'Die Reform der Sozialhilfe sieht ein Stufenmodell vor. Teil der Neuregelung sind verbindliche Voraussetzungen für die volle Leistung und ein stärkerer Fokus auf den Einstieg in den Arbeitsmarkt.',
    pro:['Verbindliche Schritte können die Vermittlung in Arbeit unterstützen.','Einheitlichere Vorgaben können Unterschiede zwischen den Ländern verringern.'],
    con:['Kürzungen können Menschen mit schwierigen Lebensumständen zusätzlich belasten.','Die Prüfung individueller Voraussetzungen bedeutet Verwaltungsaufwand.'],
    demo:[0,0,0,0], nr:{date:'10.12.2026',yes:true,subject:'Reform des Sozialhilfe-Grundsatzgesetzes',detail:'Der Nationalrat beschloss die Reform einschließlich des Stufenmodells. Der Beschluss betraf das gesamte Gesetzespaket.'},
    sources:[['Parlamentsbericht zur Sozialhilfereform','aktuelles/pk/jahr_2026/pk1222']]
  },
  {
    id:'wehrdienst-2026',category:'Sicherheit',icon:'vote',type:'Gesetz',
    title:'Soll an den sechsmonatigen Grundwehrdienst ein verpflichtender weiterer Wehrdienst anschließen?',
    summary:'Die Wehrdienstreform sieht nach dem Grundwehrdienst einen zusätzlichen verpflichtenden Dienst als Zeitsoldat und für einen Großteil der Wehrpflichtigen spätere Milizübungen vor.',
    pro:['Längere Ausbildung kann die Einsatzbereitschaft des Bundesheeres stärken.','Eine besser ausgebildete Miliz kann bei Krisen zusätzliche Kapazität bieten.'],
    con:['Der Dienst verzögert den Einstieg in Ausbildung oder Beruf.','Längere Dienstzeiten verursachen zusätzliche Kosten für Staat und Betroffene.'],
    demo:[0,0,0,0],nr:{date:'09.12.2026',yes:true,subject:'Wehrdienstreform',detail:'Der Nationalrat nahm die Reform einschließlich der zusätzlichen Dienstpflicht an.'},
    sources:[['Parlamentsbericht zur Wehr- und Zivildienstreform','aktuelles/pk/jahr_2026/pk1211']]
  },
  {
    id:'integration-2026',category:'Integration',icon:'book',type:'Gesetz',
    title:'Soll ein Integrationsprogramm mit Deutsch-, Werte- und Erwerbsmaßnahmen verpflichtend sein?',
    summary:'Das neue Programm betrifft unter anderem Asyl- und subsidiär Schutzberechtigte. Es verknüpft Sprachförderung, Orientierung und Arbeitsmarktmaßnahmen mit verbindlichen Teilnahmevorgaben. Für bestimmte Pflichtverletzungen sind Sanktionen vorgesehen.',
    pro:['Frühzeitige Sprachförderung kann die gesellschaftliche und berufliche Teilhabe erleichtern.','Verbindliche Angebote können die Teilnahme planbarer machen.'],
    con:['Starre Pflichten können Betreuungspflichten oder individuelle Bedürfnisse zu wenig berücksichtigen.','Sanktionen können Betroffene zusätzlich unter finanziellen Druck setzen.'],
    demo:[0,0,0,0],nr:{date:'10.12.2026',yes:true,subject:'Verpflichtendes Integrationsprogramm',detail:'Das Gesetzespaket wurde in geänderter Fassung angenommen; die Abstimmung galt dem gesamten Paket.'},
    sources:[['Parlamentsbericht zum Integrationsprogramm','aktuelles/pk/jahr_2026/pk1221']]
  },
  {
    id:'strom-2026',category:'Energie',icon:'tool',type:'Debatte',
    title:'Soll der Staat bei außergewöhnlich hohen Strompreisen den Preis für einen Grundverbrauch begrenzen?',
    summary:'Im Dezember wurde ein Krisenmechanismus für Strompreise im Nationalrat beraten. Er soll in außergewöhnlichen Preiskrisen Haushalte für einen begrenzten jährlichen Stromverbrauch entlasten. Die Frage bezieht sich auf das Prinzip einer solchen Preisbegrenzung.',
    pro:['Ein abgesicherter Grundverbrauch kann Haushalte vor starken Preissprüngen schützen.','Eine klare Krisenregelung könnte schneller Entlastung ermöglichen.'],
    con:['Die Finanzierung kann den Staatshaushalt erheblich belasten.','Preisbegrenzungen können Anreize zum Stromsparen verringern.'],
    demo:[0,0,0,0],nr:null,pending:'Die Frage ist eine allgemeine Sachfrage zum Krisenmechanismus. Es ist kein eindeutiger Vergleichsbeschluss für diese Formulierung hinterlegt.',
    sources:[['Parlament: Tagesordnung vom 10. Dezember 2026','aktuelles/pk/jahr_2026/pk1201']]
  },
  {
    id:'pflege-2026',category:'Gesundheit',icon:'vote',type:'Entwurf',
    title:'Soll der Bund über den Pflegefonds höhere Entgelte für Pflege- und Betreuungspersonal 2027 und 2028 weiter absichern?',
    summary:'Ein Ministerialentwurf zur Änderung des Pflegefondsgesetzes sieht vor, dass die Länder die Entgelterhöhungen für Pflege- und Betreuungspersonal auch 2027 und 2028 fortführen. Die Frage betrifft diesen Teil des Entwurfs.',
    pro:['Verlässliche Entgelte können die Attraktivität des Pflegeberufs stärken.','Ein längerfristiger Rahmen verbessert die Personalplanung.'],
    con:['Die Fortführung beansprucht öffentliche Mittel.','Höhere Entgelte allein beheben keine Probleme bei Arbeitsbedingungen oder Personalausstattung.'],
    demo:[0,0,0,0],nr:null,pending:'Der Ministerialentwurf ist öffentlich dokumentiert. Ein Vergleichsbeschluss zu dieser Frage ist nicht hinterlegt.',
    sources:[['Ministerialentwurf 170/ME · XXVIII. GP','gegenstand/XXVIII/ME/170']]
  },
  {
    id:'apotheken-2026',category:'Gesundheit',icon:'vote',type:'Gesetz',
    title:'Sollen entsprechend geschulte Apothekerinnen und Apotheker bestimmte Impfungen durchführen dürfen?',
    summary:'Die beschlossene Reform schafft eine zusätzliche Möglichkeit für bestimmte Schutzimpfungen in Apotheken. Fortbildung und weitere Vorgaben sind Voraussetzung; für bestimmte Personen gelten Ausnahmen.',
    pro:['Ein zusätzliches Angebot kann den Zugang zu Impfungen erleichtern.','Es kann Arztpraxen bei geeigneten Routineleistungen entlasten.'],
    con:['Apotheken benötigen geeignete Räume, Ausrüstung und zusätzliche Schulungen.','Eine Abstimmung mit ärztlichen Behandlungen und Dokumentationssystemen ist wichtig.'],
    demo:[0,0,0,0],nr:{date:'11.12.2026',yes:true,subject:'Gesetzliche Grundlage für Impfungen in Apotheken',detail:'Der Nationalrat beschloss die Sammelnovelle einstimmig. Sie ermöglicht bestimmte Impfungen unter festgelegten Voraussetzungen.'},
    sources:[['Parlamentsbericht zum Impfen in Apotheken','aktuelles/pk/jahr_2026/pk1232']]
  },
  {
    id:'staatsanwaltschaft-2026',category:'Rechtsstaat',icon:'parliament',type:'Entwurf',
    title:'Soll eine weisungsfreie Bundesstaatsanwaltschaft die oberste Aufsicht über Staatsanwaltschaften übernehmen?',
    summary:'Zwei Regierungsvorlagen sehen die Einrichtung einer unabhängigen Bundesstaatsanwaltschaft vor. Damit würde die oberste Weisungs- und Aufsichtsfunktion neu organisiert.',
    pro:['Eine unabhängige Spitze kann das Vertrauen in die Unabhängigkeit von Strafverfahren stärken.','Politische Einflussmöglichkeiten auf einzelne Verfahren könnten begrenzt werden.'],
    con:['Demokratische Kontrolle muss auch bei einer unabhängigen Behörde gesichert sein.','Eine neue Organisationsstruktur erfordert Ressourcen und klare Zuständigkeiten.'],
    demo:[0,0,0,0],nr:null,pending:'Die Regierungsvorlagen liegen vor; ein Nationalratsbeschluss ist hier nicht hinterlegt.',
    sources:[['Parlament: Entwürfe zur Bundesstaatsanwaltschaft','aktuelles/pk/jahr_2026/pk1167']]
  },
  {
    id:'zivildienst-2026',category:'Soziales',icon:'vote',type:'Gesetz',
    title:'Soll der Zivildienst bei zu wenigen Grundwehrdienstantritten von neun auf elf Monate verlängert werden?',
    summary:'Die Zivildienstreform erlaubt eine Verlängerung bei Unterschreiten einer gesetzlich festgelegten Zahl an Grundwehrdienstantritten. Bei der Verlängerung soll auch die monatliche Grundvergütung steigen.',
    pro:['Soziale Einrichtungen hätten länger Unterstützung durch eingearbeitete Zivildienstleistende.','Die höhere Vergütung könnte die zusätzliche Dienstzeit teilweise ausgleichen.'],
    con:['Die Verlängerung greift stärker in den Bildungs- und Berufsweg ein.','Einrichtungen bleiben möglicherweise auf befristete Pflichtdienste statt reguläres Personal angewiesen.'],
    demo:[0,0,0,0],nr:{date:'09.12.2026',yes:true,subject:'Zivildienstreform',detail:'Der Nationalrat nahm die geänderte Reform mit der erforderlichen Zweidrittelmehrheit an.'},
    sources:[['Parlamentsbericht zur Wehr- und Zivildienstreform','aktuelles/pk/jahr_2026/pk1211']]
  }
);

// Amtliche Beteiligungsverfahren (BMI, 17.12.2026). Originalbezeichnungen.
const VOLKSBEGEHREN = [
  ['22.01.2025','KAMPFHUNDERASSEN: ZUCHTVERBOT / IMPORTVERBOT','text_kampfhunderassen_zuchtverbot_importverbot_bf_220125.pdf'],
  ['28.01.2025','Einschränkung privates Feuerwerk.','text_einschraenkung_privates_feuerwerk.pdf'],
  ['30.01.2025','Bitcoin für Österreich','text_bitcoin_fuer_oesterreich_30012025_bf.pdf'],
  ['30.01.2025','Vereinbarkeit Studium - Arbeit','bf_text_und_beiblatt_vereinbarkeit_studium_arbeit_30012025.pdf'],
  ['21.02.2025','flächendeckendes privates Böllerverbot','text_flaechendeckendes_privates_boellerverbot_bf_2025021.pdf'],
  ['11.03.2025','Smartmeter-Diktatur beenden!','text_vb_smartmeter-diktatur_beenden_bf_20250311.pdf'],
  ['03.04.2025','SOS PFLEGE!','text_sos_pflege_03042025_bf.pdf'],
  ['16.04.2025','Nie wieder Krieg','text_vb_nie_wieder_krieg_20250416_bf.pdf'],
  ['22.04.2025','Mountainbiken Freies WEGERECHT','text_vb_mountainbiken_bf_22042025.pdf'],
  ['28.04.2025','Insektenverbot im Essen','bf_text_insektenverbot_im_essen.pdf'],
  ['09.05.2025','THC-Grenzwert Anpassung','text_thc-grenzwert_anpassung_bf_20250509.pdf'],
  ['22.05.2025','FRIEDENSPOLITIK statt KRIEG','text_friedenspolitik_statt_krieg.pdf'],
  ['22.05.2025','Kinderschutz jetzt!','text_kinderschutz_jetzt_bf_22052025.pdf'],
  ['06.06.2025','Nummerntafeln für Fahrräder','text_vb_nummerntafeln_fuer_fahrraeder_bf_20250606.pdf'],
  ['03.07.2025','Social-Media-Verbot für Unter-16-Jährige','bf_text_social_media_verbot_fuer_unter_16_jaehrige_03072025.pdf'],
  ['08.07.2025','Abschaffung des Präsenzdienstes','text_abschaffung_des_praesenzdienstes_bf_08072025.pdf'],
  ['10.09.2025','Anerkennung Staat Palästina','text_anerkennung_staat_palaestina_bf_20250910.pdf'],
  ['16.09.2025','Pensionsantrittsalter muss bleiben','text_pensionsantrittsalter_muss_bleiben_bf_20250916.pdf'],
  ['08.10.2025','Karenzbegehren','text_karenzbegehren_bf_08102025.pdf'],
  ['28.10.2025','NEUE GERECHTE FIRMENZIELSETZUNG','text_neue_gerechte_firmenzielsetzung_bf.pdf'],
  ['30.10.2025','Erdverkabelung statt Monstermasten','text_erdverkabelung_statt_monstermasten_bf_30102025.pdf'],
  ['16.01.2026','Abtreibungs-Strafgesetz-Paragraphen streichen: Neu','text_abtreibungs-strafgesetz-paragraphen_streichen_neu_20260116_bf.pdf'],
  ['16.01.2026','Abtreibungspille rezeptfrei: Neu','text_abtreibungspille_rezeptfrei_neu_20260116_bf.pdf'],
  ['22.01.2026','Fahrschulinsolvenz - Fahrschüler schützen','text_vb_fahrschulinsolvenz_-_fahrschueler_schuetzen_20260122_bf.pdf'],
  ['03.02.2026','NEUWAHL - Volksbegehren','text_vb_neuwahl-volksbegehren_bf_20260203.pdf'],
  ['09.02.2026','Auflösung der Bundesländer','text_vb_aufloesung_der_bundeslaender_bf_20260209.pdf'],
  ['19.02.2026','Stopp den Pflegeraub!','text_vb_stopp_denpflegeraub_bf_20260219.pdf'],
  ['16.03.2026','UNBEWAFFNETE NEUTRALITÄT','text_vb_unbewaffnete_neutralitaet_20260316_bf.pdf'],
  ['24.03.2026','„Pensionisten Volksbegehren“','text_pensionisten_volksbegehren_bf.pdf'],
  ['02.04.2026','ÖSTERREICH - sparsam, modern','text_vb_oesterreich_-_sparsam_modern_bf_20260402.pdf'],
  ['14.04.2026','Spritpreis sofort begrenzen','text_des_vb_spritpreis_sofort_begrenzen_bf_20260414.pdf'],
  ['23.04.2026','Zeitumstellung sofort beenden','text_des_vb_zeitumstellung_sofort_beenden_bf_20260423.pdf'],
  ['12.05.2026','Digitale sexualisierte Gewalt','text_vb_digitale_sexualisierte_gewalt_bf_20260512.pdf'],
  ['12.06.2026','UKRAINE EU-Beitritt: NEIN','text-volksbegehren-ukraine-eu-beitritt-nein_bf_20260612.pdf'],
  ['22.07.2026','ALLE müssen sparen!','text-vb-alle-muessen-sparen_bf_20260722.pdf'],
  ['20.08.2026','Hitzeschutz für Kinder','text-des-vb-hitzeschutz-fuer-kinder-bf-20260820.pdf'],
  ['22.09.2026','ORF-VOLKSBEGEHREN','text-des-vb-orf-volksbegehren-bf-20260924.pdf'],
  ['24.09.2026','ORF Zwangsbeitrag abschaffen','text-vb-orf-zwangsbeitrag-abschaffen-bf-20260924.pdf'],
  ['23.10.2026','ORF-Beitrag - Österreich vorwärtsbringen','text-vb-orf-beitrag-oesterreich-vorwaertsbringen_bf.pdf'],
  ['10.11.2026','Parteien-Speck weg','text-des-vb-parteien-speck-weg-bf-20261110.pdf'],
  ['12.11.2026','Schmotzers Gesetz','text-vb-schmotzers-gesetz-beiblatt_bf_20261112.pdf'],
  ['24.11.2026','SPORT FÜR ALLE','vb-sport-fuer-alle-bf-20261124.pdf'],
  ['17.12.2026','Steuern jetzt senken!','beiblatt-vb-steuern-jetzt-senken-bf-20261217.pdf']
].reverse();
