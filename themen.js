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
