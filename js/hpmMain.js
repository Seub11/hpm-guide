var item
var currentLang
var currentView
var prevLang
var prevView
var sourceTextUse = `ID,EN,CZ,DE,FR,HU,IT,NL,PL,,\n \
1,HPM Guide,VPM Průvodce,HPM Anleitung,HPM Guide,NPM Útmutató,MAP Guida,HPM Gids,WPP Przewodnik,,\n \
2,Quick Menu,Rychlé Menu,Schnelles Menü,Menu Rapide,Gyorsmenü,Menu Rapido,Snelmenu,Szybkie Menu,,\n \
3,Home,Úvodní stránka,Startseite,Accueil,Kezdőlap,Pagina iniziale,Startpagina,Strona główna,,\n \
4,Sales View,Prodejní pohled,Verkaufsansicht,Vue ventes,Értékesítői nézet,Vista vendite,Verkoopweergave,Widok sprzedaży,,\n \
5,Tech View,Technický pohled,Technische Ansicht,Vue technique,Technikai nézet,Vista tecnica,Technische weergave,Widok techniczny,,\n \
6,Products,Produkty,Produkte,Produits,Termékek,Prodotti,Producten,Produkty,,\n \
7,Look up information based on product,Vyhledávání informací na základě produktu,Informationen nach Produkt suchen,Recherche d'informations sur la base du produit,Információk keresése termék alapján,Cercare informazioni in base al prodotto,Informatie opzoeken op basis van product,Wyszukaj informacje na podstawie produktu,,\n \
8,Catalogues,Katalogy,Kataloge,Catalogues,Katalógusok,Cataloghi,Catalogi,Katalogi,,\n \
9,Look up information via catalogues,Vyhledávání informací v katalozích,Informationen in Katalogen nachschlagen,Recherche d'informations via les catalogues,Információk keresése katalógusokon keresztül,Cercare informazioni attraverso i cataloghi,Informatie opzoeken via catalogi,Szukaj informacji w katalogach,,\n \
10,Manuals,Příručky,Handbücher,Manuels,Kézikönyvek,Manuali,Handleidingen,Podręczniki,,\n \
11,Go to the manuals,Přejděte na příručky,Zu den Handbüchern gehen,Accéder aux manuels,A kézikönyvek megtekintése,Vai ai manuali,Naar de handleidingen gaan,Przejdź do podręczników,,\n \
12,Company Introduction,Představení společnosti,Vorstellung der Firma,Présentation de l'entreprise,A vállalat bemutatása,Presentazione della società,Introductie van het bedrijf,Wprowadzenie do firmy,,\n \
13,Comparison,Srovnání,Vergleich,Comparaison,Összehasonlítás,Confronto,Vergelijking,Porównanie,,\n \
14,Compare solutions by method,Porovnání řešení podle metody,Lösungen nach Methode vergleichen,Comparer les solutions par méthode,Megoldások összehasonlítása módszer szerint,Confronta le soluzioni per metodo,Vergelijk oplossingen per methode,Porównaj rozwiązania według metod,,\n \
15,Applications,Aplikace,Anwendungen,Applications,Alkalmazások,Applicazioni,Toepassingen,Zastosowania,,\n \
16,Measurement and inspection methods by application and product,Metody měření a kontroly podle aplikací a výrobků,Mess- und Prüfverfahren nach Anwendung und Produkt,Méthodes de mesure et d'inspection par application et par produit,Mérési és ellenőrzési módszerek alkalmazás és termék szerint,Metodi di misurazione e ispezione per applicazione e prodotto,Meet- en inspectiemethoden per toepassing en product,Metody pomiaru i kontroli według zastosowań i produktów,,\n \
17,Competitors,Konkurenti,Mitbewerber,Concurrents,Versenytársak,Concorrenti,Concurrenten,Konkurenci,,\n \
18,See information about competitor products,Podívejte se na informace o konkurenčních produktech,Informationen über Produkte von Mitbewerbern anzeigen,Voir les informations sur les produits concurrents,A versenytársak termékeiről szóló információk megtekintése,Informazioni sui prodotti della concorrenza,Bekijk informatie over producten van concurrenten,Zobacz informacje o produktach konkurencji,,\n \
19,Virtual Factory,Virtuální továrna,Virtuelle Fabrik,Usine virtuelle,Virtuális gyár,Fabbrica virtuale,Virtuele fabriek,Wirtualna Fabryka,,\n \
20,Go to the MEA Virtual Factories,Přejděte do virtuální továrny VPM,Gehen Sie zu den virtuellen Fabriken von HPM,Accéder aux Usines Virtuelles MHP,A NPM virtuális gyárai,Andare alle fabbriche virtuali MAP,Ga naar de HPM virtuele fabriek,Przejdź do Wirtualnych Fabryk WPP,,\n \
21,Useful Links,Užitečné odkazy,Nützliche Links,Liens utiles,Hasznos linkek,Link utili,Nuttige links,Przydatne linki,,\n \
22,3D Files,3D soubory,3D-Dateien,Fichiers 3D,3D fájlok,File 3D,3D-bestanden,Pliki 3D,,\n \
23,ILS Information,Informace o ILS,ILS-Informationen,Informations sur ILS,ILS információk,Informazioni su ILS,ILS informatie,Informacje o ILS,,\n \
24,Datasheets,Datové listy,Datenblätter,Fiches techniques,Műszaki adatlapok,Schede tecniche,Gegevensbladen,Arkusze danych,,\n \
25,Communication,Komunikace,Kommunikation,Communications,Kommunikáció,Comunicazioni,Communicatie,Komunikacja,,\n \
26,Non-Release Products,Nevydané produkty,Nicht freigegebene Produkte,Produits non commercialisés,Nem forgalmazott termékek,Prodotti non rilasciati,Niet-vrijgegeven producten,Produkty nieopublikowane,,\n \
27,Calibration Certificate Samples,Vzorky kalibračních certifikátů,Muster für Kalibrierungszertifikate,Exemples de certificats d'étalonnage,Kalibrálási tanúsítvány-minták,Campioni del certificato di calibrazione,Voorbeelden van kalibratiecertificaten,Przykłady certyfikatów kalibracji,,\n \
28,Skillup MEA,Skillup MEA,Skillup MEA,Skillup MEA,Skillup MEA,Skillup MEA,Skillup MEA,Skillup MEA,Skillup MEA,\n \
29,reserved for quick menu,,,,,,,,,\n \
30,LK-G3000,LK-G3000,LK-G3000,LK-G3000,LK-G3000,LK-G3000,LK-G3000,LK-G3000,,\n \
31,LK-G5000,LK-G5000,LK-G5000,LK-G5000,LK-G5000,LK-G5000,LK-G5000,LK-G5000,,\n \
32,LJ-V7000,LJ-V7000,LJ-V7000,LJ-V7000,LJ-V7000,LJ-V7000,LJ-V7000,LJ-V7000,,\n \
33,LJ-X8000,LJ-X8000,LJ-X8000,LJ-X8000,LJ-X8000,LJ-X8000,LJ-X8000,LJ-X8000,,\n \
34,CL-3000,CL-3000,CL-3000,CL-3000,CL-3000,CL-3000,CL-3000,CL-3000,,\n \
35,LS-7000,LS-7000,LS-7000,LS-7000,LS-7000,LS-7000,LS-7000,LS-7000,,\n \
36,LS-9000,LS-9000,LS-9000,LS-9000,LS-9000,LS-9000,LS-9000,LS-9000,,\n \
37,TM-3000,TM-3000,TM-3000,TM-3000,TM-3000,TM-3000,TM-3000,TM-3000,,\n \
38,TM-X5000,TM-X5000,TM-X5000,TM-X5000,TM-X5000,TM-X5000,TM-X5000,TM-X5000,,\n \
39,LJ-X8000A,LJ-X8000A,LJ-X8000A,LJ-X8000A,LJ-X8000A,LJ-X8000A,LJ-X8000A,LJ-X8000A,,\n \
40,LJ-S8000,LJ-S8000,LJ-S8000,LJ-S8000,LJ-S8000,LJ-S8000,LJ-S8000,LJ-S8000,,\n \
41,LJ-S8000,LJ-S8000,LJ-S8000,LJ-S8000 PC Connection,LJ-S8000,LJ-S8000,LJ-S8000,LJ-S8000,,\n \
42,reserved for products,,,,,,,,,\n \
43,reserved for products,,,,,,,,,\n \
44,reserved for products,,,,,,,,,\n \
45,1D Displacement Sensors General Catalogue,1D senzory měření vzdálenosti všeobecný katalog,1D-Wegmessensoren Produktkatalog,Capteurs de déplacement 1D catalogue général,1D elmozdulás-érzékelők általános katalógus,Sensori di spostamento 1D catalogo generale,1D verplaatsingssensoren algemene catalogus,Czujniki przemieszczenia 1D katalog ogólny,,\n \
46,Product Lineup Catalogue,Katalog produktové řady,Katalog der Produktpalette,Catalogue de la gamme de produits,Termékcsalád-katalógus,Catalogo della linea di prodotti,Catalogus productoverzicht,Katalog asortymentu produktów,,\n \
47,New Products,Nové produkty,Neue Produkte,Nouveaux produits,Új termékek,Nuovi prodotti,Nieuwe producten,Nowe produkty,,\n \
48,TM-X Pouch,TM-X Pouch,TM-X Pouch,TM-X Pouch,TM-X Pouch,TM-X Pouch,TM-X Pouch,TM-X Pouch,,\n \
49,Sustainability,Sustainability,Sustainability,Sustainability,Sustainability,Sustainability,Sustainability,Sustainability,Sustainability,\n \
50,reserved for catalogues,,,,,,,,,\n \
51,reserved for catalogues,,,,,,,,,\n \
52,reserved for catalogues,,,,,,,,,\n \
53,reserved for catalogues,,,,,,,,,\n \
54,reserved for catalogues,,,,,,,,,\n \
55,reserved for catalogues,,,,,,,,,\n \
56,reserved for catalogues,,,,,,,,,\n \
57,reserved for catalogues,,,,,,,,,\n \
58,reserved for catalogues,,,,,,,,,\n \
59,reserved for catalogues,,,,,,,,,\n \
60,reserved for catalogues,,,,,,,,,\n \
61,reserved for catalogues,,,,,,,,,\n \
62,reserved for catalogues,,,,,,,,,\n \
63,reserved for catalogues,,,,,,,,,\n \
64,reserved for catalogues,,,,,,,,,\n \
65,LJ-X8000 2D,LJ-X8000 2D,LJ-X8000 2D,LJ-X8000 2D,LJ-X8000 2D,LJ-X8000 2D,LJ-X8000 2D,LJ-X8000 2D,,\n \
66,LJ-X8000 3D,LJ-X8000 3D,LJ-X8000 3D,LJ-X8000 3D,LJ-X8000 3D,LJ-X8000 3D,LJ-X8000 3D,LJ-X8000 3D,,\n \
67,LJ-X8000A,LJ-X8000A,LJ-X8000A,LJ-X8000A,LJ-X8000A,LJ-X8000A,LJ-X8000A,LJ-X8000A,,\n \
68,LS-7600,LS-7600,LS-7600,LS-7600,LS-7600,LS-7600,LS-7600,LS-7600,,\n \
69,reserved for manuals,,,,,,,,,\n \
70,reserved for manuals,,,,,,,,,\n \
71,reserved for manuals,,,,,,,,,\n \
72,reserved for manuals,,,,,,,,,\n \
73,reserved for manuals,,,,,,,,,\n \
74,reserved for manuals,,,,,,,,,\n \
75,reserved for manuals,,,,,,,,,\n \
76,reserved for manuals,,,,,,,,,\n \
77,reserved for manuals,,,,,,,,,\n \
78,reserved for manuals,,,,,,,,,\n \
79,reserved for manuals,,,,,,,,,\n \
80,reserved for manuals,,,,,,,,,\n \
81,reserved for manuals,,,,,,,,,\n \
82,reserved for manuals,,,,,,,,,\n \
83,reserved for manuals,,,,,,,,,\n \
84,reserved for manuals,,,,,,,,,\n \
85,Comparison Presentations,Srovnávací prezentace,Vergleich Präsentationen,Présentations comparatives,Összehasonlítási bemutatók,Presentazioni a confronto,Vergelijking Presentaties,Prezentacje porównawcze,,\n \
86,LK vs. IL Comparison,Srovnání LK vs. IL,LK vs. IL Vergleich,Comparaison entre LK et IL,LK vs. IL összehasonlítás,Confronto tra LK e IL,Vergelijking LK vs. IL,Porównanie LK vs. IL,,\n \
87,LJ-X vs. LJ-V Comparison,Srovnání LJ-X vs. LJ-V,LJ-X vs. LJ-V Vergleich,Comparaison entre LJ-X et LJ-V,LJ-X vs. LJ-V összehasonlítás,Confronto LJ-X vs. LJ-V,Vergelijking LJ-X vs. LJ-V,Porównanie LJ-X vs. LJ-V,,\n \
88,Double Head Thickness,Dvojitá tloušťka hlavy,Doppelkopf-Dicke,Alignement épaisseur,Dupla-érzékelős vastagság,Spessore della doppia testa,Dikte dubbele kop,Grubość podwójnej głowicy,,\n \
89,Glass Thickness,Tloušťka skla,Glasdicke,Épaisseur du verre,Üvegvastagság,Spessore del vetro,Glasdikte,Grubość szkła,,\n \
90,3D Profile,3D profil,3D-Profil,Profil 3D,3D profil,Profilo 3D,3D-profiel,Profil 3D,,\n \
91,Dispensing,Dávkování,Dosieren,Distribution,Adagolás,Distribuzione,Dosering,Dozowanie,,\n \
92,Welding,Svařování,Schweißen,Soudure,Hegesztés,Saldatura,Lassen,Spawanie,,\n \
93,Contact sensor,Kontaktní senzor,Kontakt-Sensor,Capteur de contact,Kontaktérzékelő,Sensore a contatto,Contactsensor,Czujnik kontaktowy,,\n \
94,Confocal sensor,Konfokální senzor,Konfokaler Sensor,Capteur confocal,Konfokális érzékelő,Sensore confocale,Confocale sensor,Czujnik konfokalny,,\n \
95,1D Laser sensor,1D laserový senzor,1D-Laser-Sensor,Capteur laser 1D,1D lézeres érzékelő,Sensore laser 1D,1D Lasersensor,Czujnik laserowy 1D,,\n \
96,Capacitance sensor,Kapacitní senzor,Kapazitiver Sensor,Capteur de capacité,Kapacitásérzékelő,Sensore di capacità,Capaciteitssensor,Czujnik pojemnościowy,,\n \
97,X-ray,Rentgenové záření,Röntgenaufnahme,Radiographie,Röntgenvizsgálat,Raggi X,Radiografie,Rentgen,,\n \
98,Camera / Vision,Kamera / vidění,Kamera/Vision,Caméra / Vision,Kamera / látás,Telecamera / Visione,Camera / Visie,Kamera / Wizja,,\n \
99,Operator (Human check),Obsluha (lidská kontrola),Bediener (menschliche Kontrolle),Opérateur (contrôle humain),Kezelő (emberi ellenőrzés),Operatore (controllo umano),Operator (menselijke controle),Operator (kontrola człowieka),,\n \
100,Weight check,Kontrola hmotnosti,Gewichtskontrolle,Contrôle du poids,Súlyellenőrzés,Controllo del peso,Gewichtscontrole,Kontrola wagi,,\n \
101,Spot type,Typ místa,Typ des Flecks,Type de spot,A folt típusa,Tipo di spot,Soort van spot,Typ plamki,,\n \
102,Measurement range,Rozsah měření,Messbereich,Plage de mesure,Mérési tartomány,Intervallo di misurazione,Meetbereik,Zakres pomiaru,,\n \
103,Triangulation vs. CL Comparison,Srovnání triangulace vs. CL,Vergleich der Triangulation mit CL,Comparaison triangulation vs CL,A háromszögelés és a CL összehasonlítása,Confronto tra triangolazione e CL,Vergelijking van driehoeksmeting vs. CL,Porównanie triangulacji z CL,,\n \
104,Wide Spot,Typ s širokým bodem,Breiter Lichtpunkt,Spot large,Széles pont,Spot ampio,Brede spot,Typ szeroki,,\n \
105,Application Presentations,Prezentace aplikací,Anwendungspräsentationen,Présentations d'applications,Alkalmazási előadások,Presentazioni di applicazioni,Presentaties van toepassingen,Prezentacje zastosowań,,\n \
106,Product Guides,Průvodci produkty,Produkt-Leitfäden,Guides des produits,Termékkalauzok,Guide ai prodotti,Productengidsen,Przewodniki po produktach,,\n \
107,Application Guides,Průvodci aplikacemi,Anwendungsleitfäden,Guides d'application,Alkalmazási útmutatók,Guide alle applicazioni,Toepassingsgidsen,Przewodniki po aplikacjach,,\n \
108,"Thickness, CL double head","Tloušťka, CL dvojitá hlava","Dicke, CL Doppelkopf","Épaisseur, CL double tête","Vastagság, CL dupla fej","Spessore, CL doppia testa","Dikte, CL dubbele kop","Grubość, CL podwójna głowica",,\n \
109,"Thickness, LS","Tloušťka, LS","Dicke, LS","Épaisseur, LS","Vastagság, LS","Spessore, LS","Dikte, LS","Grubość, LS",,\n \
110,"Thickness, TM","Tloušťka, TM","Dicke, TM","Épaisseur, TM","Vastagság, TM","Spessore, TM","Dikte, TM","Grubość, TM",,\n \
111,"Thickness, CL single head","Tloušťka, CL s jednou hlavou","Dicke, CL Einzelkopf","Epaisseur, CL simple tête","Vastagság, CL egy fej","Spessore, CL testa singola","Dikte, CL enkele kop","Grubość, CL pojedyncza głowica",,\n \
112,"Profile, LJ 3D","Profil, LJ 3D","Profil, LJ 3D","Profil, LJ 3D","Profil, LJ 3D","Profilo, LJ 3D","Profiel, LJ 3D","Profil, LJ 3D",,\n \
113,"Profile, LJ 2D","Profil, LJ 2D","Profil, LJ 2D","Profilé, LJ 2D","Profil, LJ 2D","Profilo, LJ 2D","Profiel, LJ 2D","Profil, LJ 2D",,\n \
114,"Dispensing, LJ","Dávkování, LJ","Dispensen, LJ","Dépose, LJ","Adagolás, LJ","Dosaggio, LJ","Doseren, LJ","Dozowanie, LJ",,\n \
115,"Welding, LJ","Svařování, LJ","Schweißen, LJ","Soudure, LJ","Hegesztés, LJ","Saldatura, LJ","Lassen, LJ","Spawanie, LJ",,\n \
116,"Profile, LK","Profil, LK","Profil, LK","Profilé, LK","Profil, LK","Profilo, LK","Profiel, LK","Profil, LK",,\n \
117,"Vibration, LK","Vibrace, LK","Vibration, LK","Vibration, LK","Rezgés, LK","Vibrazione, LK","Trillen, LK","Wibracje, LK",,\n \
118,"Diameter, LS","Průměr, LS","Durchmesser, LS","Diamètre, LS","Átmérő, LS","Diametro, LS","Diameter, LS","Średnica, LS",,\n \
119,"Diameter, TM","Průměr, TM","Durchmesser, TM","Diamètre, TM","Átmérő, TM","Diametro, TM","Diameter, TM","Średnica, TM",,\n \
120,LJ-X Typical Applications,Typické aplikace LJ-X,LJ-X Typische Anwendungen,LJ-X Applications typiques,LJ-X tipikus alkalmazások,Applicazioni tipiche di LJ-X,LJ-X typische toepassingen,Typowe zastosowania LJ-X,,\n \
121,LJ-X Profile Measurement,Měření profilu LJ-X,LJ-X Profilmessung,LJ-X Mesure de profil,LJ-X profilmérés,Misura di profili LJ-X,LJ-X Profielmeting,Pomiar profili LJ-X,,\n \
122,LJ-X 3D Measurement,LJ-X 3D měření,LJ-X 3D-Messung,LJ-X Mesure 3D,LJ-X 3D mérés,Misura 3D LJ-X,LJ-X 3D meting,LJ-X Pomiar 3D,,\n \
123,LJ-X Dispensing,Dávkování LJ-X,LJ-X Dosieren,LJ-X Dispensing,LJ-X adagolás,Dosaggio LJ-X,LJ-X Doseren,LJ-X Dozowanie,,\n \
124,LJ-X Ultra Long-Range,LJ-X s velmi dlouhým dosahem,LJ-X Ultra Long-Range,LJ-X Ultra Longue Portée,LJ-X Ultra nagy hatótávolságú,LJ-X Ultra Long-Range,LJ-X ultra lang bereik,LJ-X Ultra Long-Range,,\n \
125,LJ-V Key Technology Guide,Průvodce klíčovou technologií LJ-V,LJ-V Leitfaden Schlüsseltechnologie,Guide technologique de la clé LJ-V,LJ-V Kulcsfontosságú technológiai útmutató,Guida alla tecnologia delle chiavi LJ-V,LJ-V Sleuteltechnologiegids,LJ-V Przewodnik po technologii klucza,,\n \
126,CL New Concept in Thickness Measurement,CL Nová koncepce měření tloušťky,CL Neues Konzept für die Dickenmessung,CL Nouveau concept de mesure d'épaisseur,CL Új koncepció a vastagságmérésben,CL Nuovo concetto di misura dello spessore,CL Nieuw concept in diktemeting,CL Nowa koncepcja w pomiarach grubości,,\n \
127,CL Non-Contact Thickness,Bezkontaktní měření tloušťky CL,CL Berührungslose Dickenmessung,CL Mesure d'épaisseur sans contact,CL érintésmentes vastagságmérés,CL Spessore senza contatto,CL Contactloze diktemeting,CL Bezkontaktowy pomiar grubości,,\n \
128,CL Automotive & Metal Industry,CL Automobilový a kovoprůmyslový průmysl,CL Automobil- und Metallindustrie,CL Industrie automobile et métallurgique,CL Autóipar és fémipar,CL Industria automobilistica e metallurgica,CL Auto- en metaalindustrie,CL Przemysł motoryzacyjny i metalowy,,\n \
129,CL Technology Guide,Průvodce technologií CL,CL Technologie-Leitfaden,Guide technologique CL,CL technológiai útmutató,Guida alla tecnologia CL,CL technologiegids,Przewodnik po technologiach CL,,\n \
130,TM-X Precision Tools,Přesné nástroje TM-X,TM-X Präzisionswerkzeuge,TM-X Outils de précision,TM-X precíziós szerszámok,TM-X Strumenti di precisione,TM-X precisiegereedschap,TM-X Narzędzia precyzyjne,,\n \
131,TM-X Processed Metal Parts,TM-X Zpracované kovové díly,TM-X Verarbeitete Metallteile,TM-X Pièces métalliques usinées,TM-X Megmunkált fém alkatrészek,TM-X Parti metalliche lavorate,TM-X Bewerkte metalen onderdelen,TM-X Obrabiane części metalowe,,\n \
132,TM-X Medical Devices,TM-X Zdravotnické přístroje,TM-X Medizinische Geräte,TM-X Dispositifs médicaux,TM-X Orvostechnikai eszközök,TM-X Dispositivi medici,TM-X Medische apparatuur,TM-X Urządzenia medyczne,,\n \
133,TM-X Electronic Components,TM-X Elektronické součástky,TM-X Elektronische Komponenten,TM-X Composants électroniques,TM-X Elektronikus alkatrészek,TM-X Componenti elettronici,TM-X Elektronische componenten,TM-X Komponenty elektroniczne,,\n \
134,TM-X Quick Setup Manual,Příručka pro rychlé nastavení TM-X,TM-X Quick Setup-Handbuch,Manuel d'installation rapide du TM-X,TM-X gyorsbeállítási kézikönyv,Manuale di impostazione rapida TM-X,TM-X Snelle Instelling Handleiding,Podręcznik szybkiej konfiguracji TM-X,,\n \
135,TM-X Advantages to Switch,Výhody TM-X oproti přepínači,TM-X Vorteile zum Wechseln,TM-X avantages à changer,TM-X előnyei a váltáshoz,Vantaggi del passaggio a TM-X ,TM-X voordelen voor omschakeling,Zalety przejścia na TM-X ,,\n \
136,TM-X Key Technology,Klíčová technologie TM-X,TM-X Schlüsseltechnologie,Technologie clé de TM-X,TM-X kulcsfontosságú technológia,Tecnologia chiave TM-X,TM-X belangrijkste technologie,TM-X Kluczowa technologia,,\n \
137,TM Reasons Why,Důvody proč TM,TM-Gründe warum,Raisons pour lesquelles TM,TM okok,Perché TM,TM Redenen waarom,Dlaczego TM?,,\n \
138,ADAS-Related Parts,Součásti související s ADAS,ADAS-bezogene Teile,Pièces liées à l'ADAS,ADAS-hez kapcsolódó alkatrészek,Parti correlate agli ADAS,ADAS-gerelateerde onderdelen,Części związane z ADAS,,\n \
139,Building Materials,Stavební materiály,Baumaterialien,Matériaux de construction,Építőanyagok,Materiali da costruzione,Bouwmaterialen,Materiały konstrukcyjne,,\n \
140,Connectors / Harnesses / Cables,Konektory / svazky / kabely,Steckverbinder / Kabelbäume / Kabel,Connecteurs / Faisceaux / Câbles,Csatlakozók / kábelkötegek / kábelek,Connettori / cablaggi / cavi,Schakelaars/Harnassen/Kabels,Złącza / wiązki / kable,,\n \
141,Films and Sheets,Fólie a plechy,Folien und Platten,Films et feuilles,Fóliák és lemezek,Pellicole e fogli,Films en Bladen,Folie i arkusze,,\n \
142,Food and Containers,Potraviny a nádoby,Lebensmittel und Behälter,Produits alimentaires et récipients,Élelmiszerek és tartályok,Alimenti e contenitori,Voedsel en verpakkingen,Żywność i pojemniki,,\n \
143,Lithium-ion Batteries,Lithium-iontové baterie,Lithium-Ionen-Batterien,Batteries au lithium-ion,Lítium-ion akkumulátorok,Batterie agli ioni di litio,Lithium-ion batterijen,Baterie litowo-jonowe,,\n \
144,Medical Devices,Zdravotnické přístroje,Medizinische Geräte,Appareils médicaux,Orvostechnikai eszközök,Dispositivi medici,Medische apparaten,Urządzenia medyczne,,\n \
145,Motors,Motory,Motoren,Moteurs,Motorok,Motori,Motoren,Silniki,,\n \
146,Power Semiconductors / Inverters,Výkonové polovodiče / měniče,Leistungshalbleiter / Wechselrichter,Semi-conducteurs de puissance / Onduleurs,Teljesítmény félvezetők / inverterek,Semiconduttori di potenza/inverter,Vermogenshalfgeleiders/omvormers,Półprzewodniki mocy / Inwertery,,\n \
147,Semiconductors,Polovodiče,Halbleiter,Semi-conducteurs,Félvezetők,Semiconduttori,Halfgeleiders,Półprzewodniki,,\n \
148,Automotive Parts,Automobilové díly,Automobilteile,Pièces automobiles,Autóipari alkatrészek,Parti per autoveicoli,Auto-onderdelen,Części samochodowe,,\n \
149,Batteries,Baterie,Batterien,Batteries,Akkumulátorok,Batterie,Batterijen,Baterie,,\n \
150,Bearings,Ložiska,Lager,Roulements,Csapágyak,Cuscinetti,Lagers,Łożyska,,\n \
151,Cables and Fibres,Kabely a vlákna,Kabel und Fasern,Câbles et Fibres,Kábelek és szálak,Cavi e fibre,Kabels en vezels,Kable i włókna,,\n \
152,Completed Vehicle Bodies,Kompletní karoserie vozidel,Fertige Fahrzeugkarosserien,Carrosseries de véhicules terminés,Kész karosszériák,Carrozzerie complete di veicoli,Afgewerkte voertuigcarrosserieën,Skompletowane nadwozia pojazdów,,\n \
153,Electronics,Elektronika,Elektronik,Électronique,Elektronika,Elettronica,Elektronica,Elektronika,,\n \
154,e-Vehicles,Elektronická vozidla,E-Fahrzeuge,Véhicules électriques,e-járművek,Veicoli elettronici,E-voertuigen,Pojazdy elektryczne,,\n \
155,Mobile Phones and Smartphones,Mobilní telefony a chytré telefony,Mobiltelefone und Smartphones,Téléphones mobiles et Smartphones,Mobiltelefonok és okostelefonok,Telefoni cellulari e smartphone,Mobiele telefoons en smartphones,Telefony komórkowe i smartfony,,\n \
156,Steel,Ocel,Stahl,Acier,Acél,Acciaio,Staal,Stal,,\n \
157,Printer,Tiskárny,Drucker,Imprimante,Nyomtatók,Stampanti,Printer,Drukarki,,\n \
158,reserved for applications,,,Composants électroniques,,,,,,\n \
159,reserved for applications,,,Outils de précision,,,,,,\n \
160,reserved for applications,,,Pièces métaliques usinées,,,,,,\n \
161,reserved for applications,,,Pneumatiques,,,,,,\n \
162,reserved for applications,,,Logistique,,,,,,\n \
163,reserved for applications,,,Base de donnée d'applications Virtuelles,,,,,,\n \
164,reserved for applications,,,Base de donnée d'applications Réelles,,,,,,\n \
165,reserved for applications,,,,,,,,,\n \
166,reserved for applications,,,,,,,,,\n \
167,reserved for applications,,,,,,,,,\n \
168,reserved for applications,,,,,,,,,\n \
169,reserved for applications,,,,,,,,,\n \
170,reserved for applications,,,,,,,,,\n \
171,reserved for applications,,,,,,,,,\n \
172,reserved for applications,,,,,,,,,\n \
173,reserved for applications,,,,,,,,,\n \
174,reserved for applications,,,,,,,,,\n \
175,Measurement Application Database,Databáze měřicích aplikací,Datenbank für Messanwendungen,Base de données des applications de mesure,Mérési alkalmazás adatbázis,Database delle applicazioni di misura,Database van meettoepassingen,Baza danych aplikacji pomiarowych,,\n \
176,"Submit, browse and reuse solved measurement applications","Odesílání, procházení a opakované použití vyřešených aplikací měření","Einreichen, Durchsuchen und Wiederverwenden gelöster Messanwendungen","Soumettre, parcourir et réutiliser des applications de mesure résolues","Megoldott mérési alkalmazások beküldése, böngészése és újrafelhasználása","Presentare, sfogliare e riutilizzare le applicazioni di misura risolte","Inzenden, bladeren en hergebruiken van opgeloste meetapplicaties","Zgłaszanie, przeglądanie i ponowne wykorzystywanie rozwiązanych aplikacji pomiarowych",,\n \
177,HPM G-Net,VPM G-Net,HPM G-Net,G-Net MHP,NPM G-Net,MAP G-Net,HPM G-Net,WPP G-Net,,\n \
178,HPM FAQ,VPM Často Kladené Dotazy,HPM FAQ,G-Net FAQ,NPM GYIK,MAP FAQ,HPM FAQ,WPP FAQ,,\n \
179,Measurement Products - Home Page,Výrobky pro měření - Úvodní stránka,Messtechnik-Produkte - Startseite,Produits de mesure - Page d'accueil,Mérési termékek - Főoldal,Prodotti di misura - Pagina iniziale,Meetproducten - Startpagina,Produkty pomiarowe - Strona główna,,\n \
180,Repair Service Request,Požadavek na opravu,Anfrage für Reparaturservice,Demande de service de réparation,Javítási szolgáltatás kérése,Richiesta di servizio di riparazione,Aanvraag reparatiedienst,Wniosek o naprawę,,\n \
181,Trial Unit Status Check,Kontrola stavu zkušební jednotky,Prüfung des Status der Probeeinheit,Vérification de l'état de l'unité d'essai,Trial Unit státusz ellenőrzése,Controllo dello stato dell'unità di prova,Statuscontrole proefapparaat,Kontrola stanu jednostki testowej,,\n \
182,LK,LK,LK,LK,LK,LK,LK,LK,,\n \
183,LS,LS,LS,LS,LS,LS,LS,LS,,\n \
184,CL,CL,CL,CL,CL,CL,CL,CL,,\n \
185,LJ,LJ,LJ,LJ,LJ,LJ,LJ,LJ,,\n \
186,TM,TM,TM,TM,TM,TM,TM,TM,,\n \
187,Product Home Page,Domovská stránka produktu,Produkt-Startseite,Page d'accueil du produit,Termék kezdőlap,Home page del prodotto,Startpagina van het product,Strona główna produktu,,\n \
188,Product Support Page,Stránka podpory produktu,Produkt Support Seite,Page d'assistance produit,Terméktámogatási oldal,Pagina di supporto del prodotto,Ondersteuningspagina van het product,Strona wsparcia produktu,,\n \
189,Product SharePoint Page,Stránka SharePoint produktu,Produkt SharePoint Seite,Page SharePoint du produit,Termék SharePoint oldal,Pagina SharePoint del prodotto,SharePoint-pagina van het product,Strona programu SharePoint,,\n \
190,Navigator Trial Download,Zkušební verze aplikace Navigator ke stažení,Navigator Testversion herunterladen,Téléchargement de la version d'essai de Navigator,Navigator próbaverzió letöltése,Scarica la versione di prova di Navigator,Navigator proefversie downloaden,Pobierz wersję próbną Navigatora,,\n \
191,Navigator Full Download,Plné stažení aplikace Navigator,Navigator Vollversion herunterladen,Navigator Full Download,Navigator teljes letöltése,Navigator Download completo,Navigator volledig downloaden,Nawigator Pełny Pobierz,,\n \
192,Terminal Software Download,Stažení terminálového softwaru,Terminal-Software herunterladen,Téléchargement du logiciel de terminal,Terminál szoftver letöltése,Scarica il software per i terminali,Terminal software downloaden,Oprogramowanie terminala do pobrania,,\n \
193,Simulation Software Download,Stažení simulačního softwaru,Simulationssoftware herunterladen,Téléchargement du logiciel de simulation,Szimulációs szoftver letöltése,Scarica il software di simulazione,Simulatiesoftware downloaden,Oprogramowanie symulacyjne do pobrania,,\n \
194,Activation Page,Aktivační stránka,Aktivierungsseite,Page d'activation,Aktiválási oldal,Pagina di attivazione,Activeringspagina,Strona aktywacji,,\n \
195,Test Report Tool Download Page,Stránka pro stažení nástroje Test Report,Testberichtstool Download-Seite,Page de téléchargement de l'outil de rapport de test,Tesztjelentés-eszköz letöltési oldal,Pagina di download dello strumento rapporto di prova,Downloadpagina voor de testrapportagetool,Strona pobierania narzędzia do sporządzania raportów z badań,,\n \
196,Product Support Page,Stránka podpory produktu,Produkt Support Seite,LJ-S Base PC,Terméktámogatási oldal,Pagina di supporto del prodotto,Ondersteuningspagina van het product,Strona wsparcia produktu,,\n \
197,reserved for useful links,,,Graisse pour CL,,,,,,\n \
198,reserved for useful links,,,Tableau de comparaison des résolutions,,,,,,\n \
199,reserved for useful links,,,Tableau des précisions,,,,,,\n \
200,reserved for useful links,,,,,,,,,\n \
201,reserved for useful links,,,,,,,,,\n \
202,reserved for useful links,,,,,,,,,\n \
203,reserved for useful links,,,,,,,,,\n \
204,reserved for useful links,,,,,,,,,\n \
205,Key Technologies,Klíčové technologie,Schlüsseltechnologien,Technologies clés,Kulcsfontosságú technológiák,Tecnologie chiave,Sleuteltechnologieën,Kluczowe technologie,,\n \
206,Difference of Linearity Specification,Rozdíl specifikace linearity,Linearitätsdifferenz Spezifikation,Spécification de la différence de linéarité,A linearitási specifikáció különbsége,Differenza di linearità specifica,Verschil van Lineariteitsspecificatie,Różnica liniowości Specyfikacja,,\n \
207,Max. Line Scan Speed LJ-X3D with LJ-X Head,Max. rychlost řádkového skenování LJ-X3D s hlavou LJ-X,Max. Zeilen-Scan-Geschwindigkeit LJ-X3D mit LJ-X-Kopf,Max. Vitesse de balayage LJ-X3D avec tête LJ-X,Max. vonalpásztázási sebesség LJ-X3D LJ-X fejjel,Velocità massima di scansione di linea LJ-X3D con testina LJ-X,Max. lijnscansnelheid LJ-X3D met LJ-X-kop,Maks. prędkość skanowania linii LJ-X3D z głowicą LJ-X,,\n \
208,Max. Line Scan Speed LJ-X3D with LJ-V Head,Max. rychlost řádkového skenování LJ-X3D s hlavou LJ-V,Max. Zeilen-Scan-Geschwindigkeit LJ-X3D mit LJ-V-Kopf,Vitesse max. Vitesse de balayage LJ-X3D avec tête LJ-V,Max. vonalpásztázási sebesség LJ-X3D LJ-V fejjel,Velocità massima di scansione di linea LJ-X3D con testina LJ-V,Max. lijnscansnelheid LJ-X3D met LJ-V kop,Maks. prędkość skanowania linii LJ-X3D z głowicą LJ-V,,\n \
209,Function Comparison,Porovnání funkcí,Funktionsvergleich,Comparaison des fonctions,Funkció-összehasonlítás,Confronto delle funzioni,Functievergelijking,Porównanie funkcji,,\n \
210,Data Pitch Changeable and Measurement Area,Měnitelná rozteč dat a oblast měření,Veränderbarer Datenabstand und Messbereich,Zone de mesure et pas de données modifiables,Változtatható adattávolság és mérési terület,Passo dei dati modificabile e area di misurazione,Wijzigbare gegevens en meetgebied,Możliwość zmiany skoku danych i obszaru pomiaru,,\n \
211,Max. Line Scan Speed LJ-X8000A with LJ-X Head,Max. rychlost řádkového skenování LJ-X8000A s hlavou LJ-X,Max. Zeilen-Scan-Geschwindigkeit LJ-X8000A mit LJ-X-Kopf,Vitesse max. Vitesse de balayage LJ-X8000A avec tête LJ-X,Max. vonalpásztázási sebesség LJ-X8000A LJ-X fejjel,Velocità massima di scansione di linea LJ-X8000A con testina LJ-X,Max. lijnscansnelheid LJ-X8000A met LJ-X-kop,Maks. prędkość skanowania linii LJ-X8000A z głowicą LJ-X,,\n \
212,Max. Line Scan Speed LJ-X8000A with LJ-V Head,Max. rychlost řádkového skenování LJ-X8000A s hlavou LJ-V,Max. Zeilen-Scan-Geschwindigkeit LJ-X8000A mit LJ-V-Kopf,Vitesse max. Vitesse de balayage LJ-X8000A avec tête LJ-V,Max. vonalpásztázási sebesség LJ-X8000A LJ-V fejjel,Velocità massima di scansione di linea LJ-X8000A con testina LJ-V,Max. lijnscansnelheid LJ-X8000A met LJ-V kop,Maks. prędkość skanowania linii LJ-X8000A z głowicą LJ-V,,\n \
213,Datasheet Comparison,Srovnání datových listů,Vergleich der Datenblätter,Comparaison des fiches techniques,Adatlapok összehasonlítása,Confronto tra le schede tecniche,Vergelijking gegevensblad,Porównanie arkuszy danych,,\n \
214,LJ-X8000A Support Site,Stránky podpory LJ-X8000A,LJ-X8000A Unterstützungsseite,Site d'assistance LJ-X8000A,LJ-X8000A támogatási weboldal,Sito di supporto per LJ-X8000A,LJ-X8000A ondersteuningswebsite,Strona wsparcia dla LJ-X8000A,,\n \
215,ActiveX Support Site,Stránky podpory ActiveX,ActiveX-Support-Site,Site de support ActiveX,ActiveX támogatási weboldal,Sito di supporto ActiveX,ActiveX-ondersteuningswebsite,Strona wsparcia dla ActiveX,,\n \
216,Head mounting guide,Stránky podpory ActiveX,ActiveX-Support-Site,Guide de montage des têtes LJS,ActiveX támogatási weboldal,Sito di supporto ActiveX,ActiveX-ondersteuningswebsite,Strona wsparcia dla ActiveX,,\n \
217,reserved for product info,,,,,,,,,\n \
218,reserved for product info,,,,,,,,,\n \
219,reserved for product info,,,,,,,,,\n \
220,reserved for product info,,,,,,,,,\n \
221,reserved for product info,,,,,,,,,\n \
222,reserved for product info,,,,,,,,,\n \
223,reserved for product info,,,,,,,,,\n \
224,reserved for product info,,,,,,,,,\n \
225,reserved for product info,,,,,,,,,\n \
226,reserved for product info,,,,,,,,,\n \
227,reserved for product info,,,,,,,,,\n \
228,reserved for product info,,,,,,,,,\n \
229,reserved for product info,,,,,,,,,\n \
230,reserved for product info,,,,,,,,,\n \
231,reserved for product info,,,,,,,,,\n \
232,reserved for product info,,,,,,,,,\n \
233,reserved for product info,,,,,,,,,\n \
234,reserved for product info,,,,,,,,,\n \
235,"CL Double Head, Thickness Error Calculation","CL dvojitá hlava, výpočet chyby tloušťky","CL Doppelkopf, Dickenfehlerberechnung","CL double tête, calcul de l'erreur d'épaisseur","CL kettős fej, vastagsághiba számítása","CL a doppia testa, calcolo dell'errore di spessore","CL Dubbele kop, berekening diktefout","CL głowica podwójna, obliczanie błędu grubości",,\n \
236,Each Datasheet,Každý datový list,Jedes Datenblatt,Chaque fiche technique,Minden adatlap,Ogni scheda tecnica,Elk gegevensblad,Każdy arkusz danych,,\n \
237,Sampling Speed,Rychlost vzorkování,Abtastgeschwindigkeit,Vitesse d'échantillonnage,Mintavételi sebesség,Velocità di campionamento,Bemonsteringssnelheid,Prędkość próbkowania,,\n \
238,Number of Outputs Used,Počet použitých výstupů,Anzahl der verwendeten Ausgänge,Nombre de sorties utilisées,A használt kimenetek száma,Numero di uscite utilizzate,Aantal gebruikte uitgangen,Liczba używanych wyjść,,\n \
239,Optical Axis Width at Focal Point,Šířka optické osy v ohnisku,Breite der optischen Achse im Brennpunkt,Largeur de l'axe optique au point focal,Optikai tengelyszélesség a fókuszpontban,Larghezza dell'asse ottico nel punto focale,Optische asbreedte bij brandpunt,Szerokość osi optycznej w punkcie centralnym,,\n \
240,Available Functions of Each Model,Dostupné funkce každého modelu,Verfügbare Funktionen der einzelnen Modelle,Fonctions disponibles pour chaque modèle,Az egyes modellek rendelkezésre álló funkciói,Funzioni disponibili per ogni modello,Beschikbare functies van elk model,Dostępne funkcje dla każdego modelu,,\n \
241,Function,Funkce,Funktion,Fonction,Funkció,Funzione,Functie,Funkcja,,\n \
242,Target Viewer,Prohlížeč cíle,Zielsucher,Visionneuse de cibles,Céltárgy-megjelenítő,Visualizzatore target,Doelzoeker,Wizjer docelowy,,\n \
243,Tilt Correction,Korekce náklonu,Neigungskorrektur,Correction de l'inclinaison,Dőléskorrekció,Correzione dell'inclinazione,Kantelcorrectie,Korekcja nachylenia,,\n \
244,Tx-Rx Position,Poloha Tx-Rx,Tx-Rx-Position,Position Tx-Rx,Tx-Rx pozíció,Posizione Tx-Rx,Tx-Rx positie,Pozycja Tx-Rx,,\n \
245,FOCUS Monitor,Monitor FOCUS,FOCUS-Monitor,Moniteur FOCUS,FÓKUSZ monitor,Monitoraggio FOCUS,FOCUS-monitor,Monitor FOCUS,,\n \
246,LK Speed,Rychlost LK,LK Geschwindigkeit,Vitesse LK,LK Sebesség,Velocità LK,LK Snelheid,LK Prędkość,,\n \
247,LK Technology Guide,Průvodce technologií LK,LK Technologie-Leitfaden,Guide technologique LK,LK technológiai útmutató,Guida alla tecnologia LK,LK technologiegids,Przewodnik po technologiach LK,,\n \
248,Scanning Resolution,Rozlišení skenování,Scan-Auflösung,Scanning Resolution,Szkennelési felbontás,Risoluzione di scansione,Resolutie van het scannen,Rozdzielczość skanowania,,\n \
249,Minimum Measurable Thickness (Glass),Minimální měřitelná tloušťka (sklo),Messbare Mindestdicke (Glas),Épaisseur minimale mesurable (verre),Minimális mérhető vastagság (üveg),Spessore minimo misurabile (vetro),Minimaal meetbare dikte (glas),Minimalna mierzalna grubość (szkło),,\n \
250,Recommended,Doporučené,Empfohlen,Recommandé,Ajánlott,Raccomandato,Aanbevolen,Zalecane,,\n \
251,Limit,Limit,Grenzwert,Limite,Határérték,Limite,Grenswaarde,Limit,,\n \
252,Recommended (gap),Doporučená (mezera),Empfohlen (Spalt),Recommandé (fente),Ajánlott (rés),Raccomandato (spazio),Aanbevolen (spleet),Zalecane (szczelina),,\n \
253,Limit (gap),Limit (mezera),Grenzwert (Spalt),Limite (fente),Határérték (rés),Limite (spazio),Grenswaarde (opening),Limit (szczelina),,\n \
254,Mirror Technique,Technika zrcadlení,Spiegel-Technik,Technique du miroir,Tükörtechnika,Tecnica dello specchio,Spiegeltechniek,Technika lustrzana,,\n \
255,Hole Depth Measurement,Měření hloubky otvoru,Lochtiefenmessung,Mesure de la profondeur des trous,Lyukmélység mérése,Misura della profondità del foro,Gatdieptemeting,Pomiar głębokości otworu,,\n \
256,How to calibrate the thickness measurement of a transparent object,Jak kalibrovat měření tloušťky průhledného objektu,Kalibrierung der Dickenmessung eines transparenten Objekts,Comment calibrer la mesure de l'épaisseur d'un objet transparent ?,Hogyan kalibráljuk egy átlátszó tárgy vastagságmérését?,Come calibrare la misurazione dello spessore di un oggetto trasparente,Hoe de diktemeting van een transparant object te kalibreren,Jak skalibrować pomiar grubości obiektu przezroczystego,,\n \
257,Thickness Measurement Error Calculation Sheet,List pro výpočet chyby měření tloušťky,Berechnungsblatt für Fehler bei der Dickenmessung,Feuille de calcul de l'erreur de mesure de l'épaisseur,Vastagságmérési hiba-számítási lap,Foglio di calcolo dell'errore di misurazione dello spessore,Rekenblad voor diktemetingfouten,Arkusz obliczania błędu pomiaru grubości,,\n \
258,Sampling Cycle and Measurement Range,Cyklus vzorkování a rozsah měření,Probenahmezyklus und Messbereich,Cycle d'échantillonnage et plage de mesure,Mintavételi ciklus és mérési tartomány,Ciclo di campionamento e campo di misura,Bemonsteringscyclus en meetbereik,Cykl próbkowania i zakres pomiarowy,,\n \
259,Center,Středisko,Zentrum,Centre,Középpont,Centro,Centrum,Centrum,,\n \
260,Far,Daleko,Fern,Loin,Távol,Lontano,Ver,Daleko,,\n \
261,Through Glass Shift Calculation,Výpočet posunu přes sklo,Berechnung der Verschiebung durch Glas,Calcul du décalage au travers du verre,Üvegen keresztüli eltolódás számítása,Calcolo dello spostamento attraverso il vetro,Berekening van de verschuiving door glas,Obliczanie przesunięcia przez szkło,,\n \
262,Error Calculation Sheet for Thickness Measurement of a Specular Target,List pro výpočet chyby při měření tloušťky zrcadlového terče,Fehlerberechnungsblatt für die Dickenmessung eines spiegelnden Messobjekts,Feuille de calcul des erreurs pour la mesure de l'épaisseur d'une cible spéculaire,Hibaszámítási lap tükrös céltárgy vastagságméréséhez,Foglio di calcolo dell'errore per la misurazione dello spessore di un target speculare,Foutberekeningsblad voor diktemeting van een spiegelend doelwit,Arkusz obliczania błędów przy pomiarze grubości tarczy spekulacyjnej,,\n \
263,Measurement Through Glass,Měření přes sklo,Messung durch Glas,Mesure au travers du verre,Mérés üvegen keresztül,Misura attraverso il vetro,Meting door glas,Pomiar przez szkło,,\n \
264,Near,Blízko,Nah,Proche,Közel,Vicino,Dichtbij,Blisko,,\n \
265,Accuracy,Přesnost,Genauigkeit,Précision,Pontosság,Precisione,Nauwkeurigheid,Dokładność,,\n \
266,Dynamic Range,Dynamický rozsah,Dynamischer Bereich,Plage dynamique,Dinamikus tartomány,Intervallo dinamico,Dynamisch bereik,Zakres dynamiczny,,\n \
267,,,,Méthode Mesure diamètre intérieur,Többszínű konfokális módszer,Metodo confocale multicolore,Meerkleurige confocale methode,Metoda wielokolorowej konfokalnej,,\n \
268,Head Mounting,Montáž hlavy,Kopfmontage,Montage de la tête,Fej felszerelése,Montaggio della testa,Kopmontage,Mocowanie głowicy,,\n \
269,CL-007 Thickness Measurement Jig,CL-007 tloušťkový přípravek,CL-007 Dickenmessschablone,CL-007 gabarit de mesure de l'épaisseur,CL-007 vastagságmérési segédeszköz,CL-007 dima di misurazione dello spessore,CL-007 diktemeetmal,CL-007 Przyrząd do pomiaru grubości,,\n \
270,Angle Limits for Specular Targets,Limity úhlů pro zrcadlové terče,Winkelgrenzwerte für spiegelnde Targets,Limites d'angle pour les cibles spéculaires,Szöghatárok a tükrös céltárgyakhoz,Limiti d'angolo per bersagli speculari,Hoeklimieten voor spiegelende doelen,Limity kątowe dla tarcz spekulacyjnych,,\n \
271,Cooling Jacket,Chladicí plášť,Kühlmantel,Enveloppe de refroidissement,Hűtőköpeny,Camicia di raffreddamento,Koelmantel,Płaszcz chłodzący,,\n \
272,Initial Drift,Počáteční smyk,Anfangsdrift,Dérive initiale,Elindítási drift,Deriva iniziale,Initiële afwijking,Dryf początkowy,,\n \
273,Temperature Drift,Teplotní odchylka,Temperaturdrift,Dérive de la température,Hőmérsékleti drift,Deriva della temperatura,Temperatuur afwijking,Przesunięcie temperatury,,\n \
274,Mirror Jig,Zrcadlový přípravek,Spiegelschablone,Gabarit de miroir,Tükrös segédeszköz,Dima a specchio,Spiegelmal,Przyrząd do pomiaru luster,,\n \
275,Profile Measurement,Měření profilu,Profilmessung,Mesure de profil,Profilmérés,Misura di profili,Profielmeting,Pomiar profili,,\n \
276,Air Gap,Vzduchová mezera,Luftspalt,Fente d'air,Légrés,Spazio d’aria,Luchtspleet,Szczelina powietrzna,,Gap\n \
277,reserved for product info,,,Mesure épaisseur électrode,,,,,,\n \
278,reserved for product info,,,Mesure épaisseur en ligne,,,,,,\n \
279,reserved for product info,,,Wow Démo LJS,,,,,,\n \
280,reserved for product info,,,Guide de configuration facile (en ligne),,,,,,\n \
281,reserved for product info,,,Communication réseau,,,,,,\n \
282,reserved for product info,,,Guide d'installation facile,,,,,,\n \
283,reserved for product info,,,Câblage du système,,,,,,\n \
284,reserved for product info,,,Code d'activation,,,,,,\n \
285,reserved for product info,,,,,,,,,\n \
286,reserved for product info,,,,,,,,,\n \
287,reserved for product info,,,,,,,,,\n \
288,reserved for product info,,,,,,,,,\n \
289,reserved for product info,,,,,,,,,\n \
290,reserved for product info,,,,,,,,,\n \
291,reserved for product info,,,,,,,,,\n \
292,reserved for product info,,,,,,,,,\n \
293,reserved for product info,,,,,,,,,\n \
294,reserved for product info,,,,,,,,,\n \
295,reserved for product info,,,,,,,,,\n \
296,reserved for product info,,,,,,,,,\n \
297,reserved for product info,,,,,,,,,\n \
298,reserved for product info,,,,,,,,,\n \
299,reserved for product info,,,,,,,,,\n \
300,reserved for product info,,,,,,,,,\n \
301,reserved for product info,,,,,,,,,\n \
302,reserved for product info,,,,,,,,,\n \
303,reserved for product info,,,,,,,,,\n \
304,reserved for product info,,,,,,,,,\n \
305,reserved for product info,,,,,,,,,\n \
306,reserved for product info,,,,,,,,,\n \
307,reserved for product info,,,,,,,,,\n \
308,reserved for product info,,,,,,,,,\n \
309,reserved for product info,,,,,,,,,\n \
310,reserved for product info,,,,,,,,,\n \
311,reserved for product info,,,,,,,,,\n \
312,reserved for product info,,,,,,,,,\n \
313,reserved for product info,,,,,,,,,\n \
314,reserved for product info,,,,,,,,,\n \
315,reserved for product info,,,,,,,,,\n \
316,reserved for product info,,,,,,,,,\n \
317,reserved for product info,,,,,,,,,\n \
318,reserved for product info,,,,,,,,,\n \
319,reserved for product info,,,,,,,,,\n \
320,reserved for product info,,,,,,,,,\n \
321,reserved for product info,,,,,,,,,\n \
322,reserved for product info,,,,,,,,,\n \
323,reserved for product info,,,,,,,,,\n \
324,reserved for product info,,,,,,,,,\n \
325,reserved for product info,,,,,,,,,\n \
326,reserved for product info,,,,,,,,,\n \
327,reserved for product info,,,,,,,,,\n \
328,reserved for product info,,,,,,,,,\n \
329,reserved for product info,,,,,,,,,\n \
330,reserved for product info,,,,,,,,,\n \
331,reserved for product info,,,,,,,,,\n \
332,reserved for product info,,,,,,,,,\n \
333,reserved for product info,,,,,,,,,\n \
334,reserved for product info,,,,,,,,,\n \
335,reserved for product info,,,,,,,,,\n \
336,reserved for product info,,,,,,,,,\n \
337,reserved for product info,,,,,,,,,\n \
338,reserved for product info,,,,,,,,,\n \
339,reserved for product info,,,,,,,,,\n \
340,reserved for product info,,,,,,,,,\n \
341,reserved for product info,,,,,,,,,\n \
342,reserved for product info,,,,,,,,,\n \
343,reserved for product info,,,,,,,,,\n \
344,reserved for product info,,,,,,,,,\n \
345,reserved for product info,,,,,,,,,\n \
346,reserved for product info,,,,,,,,,\n \
347,reserved for product info,,,,,,,,,\n \
348,reserved for product info,,,,,,,,,\n \
349,reserved for product info,,,,,,,,,\n \
350,reserved for product info,,,,,,,,,\n \
351,reserved for product info,,,,,,,,,\n \
352,reserved for product info,,,,,,,,,\n \
353,reserved for product info,,,,,,,,,\n \
354,reserved for product info,,,,,,,,,\n \
355,reserved for product info,,,,,,,,,\n \
356,reserved for product info,,,,,,,,,\n \
357,reserved for product info,,,,,,,,,\n \
358,reserved for product info,,,,,,,,,\n \
359,reserved for product info,,,,,,,,,\n \
360,reserved for product info,,,,,,,,,\n \
361,reserved for product info,,,,,,,,,\n \
362,reserved for product info,,,,,,,,,\n \
363,reserved for product info,,,,,,,,,\n \
364,reserved for product info,,,,,,,,,\n \
365,reserved for product info,,,,,,,,,\n \
366,reserved for product info,,,,,,,,,\n \
367,reserved for product info,,,,,,,,,\n \
368,reserved for product info,,,,,,,,,\n \
369,reserved for product info,,,,,,,,,\n \
370,reserved for product info,,,,,,,,,\n \
371,reserved for product info,,,,,,,,,\n \
372,reserved for product info,,,,,,,,,\n \
373,reserved for product info,,,,,,,,,\n \
374,reserved for product info,,,,,,,,,\n \
375,reserved for product info,,,,,,,,,\n \
376,reserved for product info,,,,,,,,,\n \
377,reserved for product info,,,,,,,,,\n \
378,reserved for product info,,,,,,,,,\n \
379,reserved for product info,,,,,,,,,\n \
380,reserved for product info,,,,,,,,,\n \
381,reserved for product info,,,,,,,,,\n \
382,reserved for product info,,,,,,,,,\n \
383,reserved for product info,,,,,,,,,\n \
384,reserved for product info,,,,,,,,,\n \
385,reserved for product info,,,,,,,,,\n \
386,reserved for product info,,,,,,,,,\n \
387,reserved for product info,,,,,,,,,\n \
388,reserved for product info,,,,,,,,,\n \
389,reserved for product info,,,,,,,,,\n \
390,reserved for product info,,,,,,,,,\n \
391,reserved for product info,,,,,,,,,\n \
392,reserved for product info,,,,,,,,,\n \
393,reserved for product info,,,,,,,,,\n \
394,reserved for product info,,,,,,,,,\n \
395,reserved for product info,,,,,,,,,\n \
396,reserved for product info,,,,,,,,,\n \
397,reserved for product info,,,,,,,,,\n \
398,reserved for product info,,,,,,,,,\n \
399,reserved for product info,,,,,,,,,\n \
400,reserved for product info,,,,,,,,,\n \
401,reserved for product info,,,,,,,,,\n \
402,reserved for product info,,,,,,,,,\n \
403,reserved for product info,,,,,,,,,\n \
404,reserved for product info,,,,,,,,,\n \
405,reserved for product info,,,,,,,,,\n \
406,reserved for product info,,,,,,,,,\n \
407,reserved for product info,,,,,,,,,\n \
408,reserved for product info,,,,,,,,,\n \
409,reserved for product info,,,,,,,,,\n \
410,reserved for product info,,,,,,,,,\n \
411,reserved for product info,,,,,,,,,\n \
412,reserved for product info,,,,,,,,,\n \
413,reserved for product info,,,,,,,,,\n \
414,reserved for product info,,,,,,,,,\n \
415,reserved for product info,,,,,,,,,\n \
416,reserved for product info,,,,,,,,,\n \
417,reserved for product info,,,,,,,,,\n \
418,reserved for product info,,,,,,,,,\n \
419,reserved for product info,,,,,,,,,\n \
420,reserved for product info,,,,,,,,,\n \
421,reserved for product info,,,,,,,,,\n \
422,reserved for product info,,,,,,,,,\n \
423,reserved for product info,,,,,,,,,\n \
424,Filter table,Filtrování tabulky,Tabelle filtern,Filtrer le tableau,Táblázat szűrése,Filtrare la tabella,Tabel filteren,Filtrowanie tabeli,,\n \
425,Add New Virtual Factory,Přidání nové virtuální továrny,Neue virtuelle Fabrik hinzufügen,Ajouter une nouvelle usine virtuelle,Új virtuális gyár hozzáadása,Aggiungi una nuova fabbrica virtuale,Nieuwe virtuele fabriek toevoegen,Dodaj nową fabrykę wirtualną,,\n \
426,New VF Location,Nové umístění VT,Neuer VF-Standort,Emplacement de l'UV nouvelle,Új VGy helye,Ubicazione del nuovo VF,Nieuwe VF-locatie,Położenie nowej FW,,\n \
427,Add,Přidat,Hinzufügen,Ajouter,Hozzáadás,Aggiungi,Toevoegen,Dodaj,,\n \
428,Delete,Odstranit,Löschen,Supprimer,Törlés,Cancellare,Verwijderen,Usunąć,,\n \
429,Cancel,Zrušit,Abbrechen,Annuler,Mégse,Annullare,Annuleren,Anulować,,\n \
430,Confirm,Potvrdit,Bestätigen,Confirmer,Megerősítés,Confermare,Bevestigen,Potwierdzić,,\n \
431,VF Location,Umístění VT,VF Standort,Emplacement de l'UV,VGy helye,Ubicazione del VF,VF locatie,Położenie FW,,\n \
432,VF Name,Název VT,VF Name,Nom de l'UV,VGy neve,Nome del VF,VF naam,Nazwa FW,,\n \
433,Edit Virtual Factory,Upravit virtuální továrnu,Virtuelle Fabrik bearbeiten,Modifier l'usine virtuelle,Virtuális gyár szerkesztése,Modifica fabbrica virtuale,Virtuele fabriek bewerken,Redagowanie Wirtualnej Fabryki,,\n \
434,Instructions for Use,Návod k použití,Gebrauchsanweisung,Instructions pour l'utilisation,Használati útmutató,Istruzioni per l'uso,Gebruiksaanwijzing,Instrukcja użytkowania,,\n \
435,reserved for virtual factories,,,,,,,,,\n \
436,reserved for virtual factories,,,,,,,,,\n \
437,reserved for virtual factories,,,,,,,,,\n \
438,reserved for virtual factories,,,,,,,,,\n \
439,reserved for virtual factories,,,,,,,,,\n \
440,reserved for virtual factories,,,,,,,,,\n \
441,reserved for virtual factories,,,,,,,,,\n \
442,reserved for virtual factories,,,,,,,,,\n \
443,reserved for virtual factories,,,,,,,,,\n \
444,reserved for virtual factories,,,,,,,,,\n \
445,Download STEP file,Stáhnout soubor STEP,STEP-Datei herunterladen,Télécharger le fichier STEP,STEP fájl letöltése,Scarica il file STEP,STEP-bestand downloaden,Pobierz plik STEP,,\n \
446,reserved for 3d files,,,,,,,,,\n \
447,reserved for 3d files,,,,,,,,,\n \
448,reserved for 3d files,,,,,,,,,\n \
449,reserved for 3d files,,,,,,,,,\n \
450,Product Series,Série výrobků,Produktreihe,Gamme de produits,Termékcsalád,Serie di prodotti,Productreeks,Seria produktów,,\n \
451,Number of Data Points,Počet datových bodů,Anzahl der Datenpunkte,Nombre de points de données,Adatpontok száma,Numero di punti dati,Aantal datapunten,Liczba punktów danych,,\n \
452,Speed,Rychlost,Geschwindigkeit,Vitesse,Sebesség,Velocità,Snelheid,Prędkość,,\n \
453,List of Specifications,Seznam specifikací,Liste der Spezifikationen,Liste des spécifications,Műszaki adatok listája,Elenco delle specifiche,Lijst van specificaties,Lista specyfikacji,,\n \
454,Summary,Souhrn,Zusammenfassung,Résumé,Összefoglaló,Riepilogo,Samenvatting,Podsumowanie,,\n \
455,Details,Podrobnosti,Einzelheiten,Détails,Részletek,Dettagli,Details,Szczegóły,,\n \
456,Show,Zobrazit,Anzeigen,Afficher,Megjelenítés,Mostra,Toon,Pokaż,,\n \
457,reserved for competitors,,,,,,,,,\n \
458,reserved for competitors,,,,,,,,,\n \
459,reserved for competitors,,,,,,,,,\n \
460,Low cost,Nízké náklady,Kostengünstig,Coûts bas,Alacsony költség,Basso costo,Lage kosten,Niski koszt,,\n \
461,"Red laser only, number of data points is improved compared to the 2100","Pouze červený laser, počet datových bodů je ve srovnání s modelem 2100 lepší","Nur roter Laser, Anzahl der Datenpunkte im Vergleich zum 2100 verbessert","Laser rouge uniquement, le nombre de points de données est amélioré par rapport au 2100","Csak vörös lézer, az adatpontok száma javult a 2100-hoz képest","Solo laser rosso, numero di punti dati migliorato rispetto al 2100","Alleen rode laser, aantal datapunten verbeterd ten opzichte van de 2100","Tylko czerwony laser, liczba punktów danych jest lepsza w porównaniu z 2100",,\n \
462,"Blue laser added, larger number of data points compared to the 2300","Přidán modrý laser, větší počet datových bodů ve srovnání s 2300","Blauer Laser hinzugefügt, größere Anzahl von Datenpunkten im Vergleich zum 2300","Laser bleu ajouté, plus grand nombre de points de données par rapport au 2300","Kék lézerrel kiegészítve, nagyobb adatpontok száma a 2300-ashoz képest.","Aggiunta del laser blu, maggior numero di punti dati rispetto al 2300","Blauwe laser toegevoegd, groter aantal datapunten vergeleken met de 2300","Dodany niebieski laser, większa liczba punktów danych w porównaniu z 2300",,\n \
463,"Red and blue laser, the speed is improved compared to 2400","Červený a modrý laser, rychlost je lepší ve srovnání s 2400","Roter und blauer Laser, verbesserte Geschwindigkeit im Vergleich zum 2400","Laser rouge et bleu, la vitesse est améliorée par rapport au 2400","Vörös és kék lézer, a sebesség javul a 2400-hoz képest","Laser rosso e blu, la velocità è migliorata rispetto al 2400","Rode en blauwe laser, de snelheid is verbeterd ten opzichte van de 2400","Czerwony i niebieski laser, prędkość jest lepsza w porównaniu z 2400",,\n \
464,Long range,Dlouhý dosah,Große Reichweite,Longue portée,Nagy hatótávolság,A lungo raggio,Groot bereik,Duży zasięg,,\n \
465,Medium and long range types only,Pouze typy se středním a dlouhým dosahem,Nur Typen mit mittlerer und großer Reichweite,Types à moyenne et longue portée uniquement,Csak közepes és nagy hatótávolságú típusok,Solo tipi a medio e lungo raggio,Alleen types voor middellange en lange afstand,Tylko typy średniego i dalekiego zasięgu,,\n \
466,"OEM products from Micro-Epsilon which are 29xx-10/BL and 29xx-25/BL, blue laser","OEM výrobky od společnosti Micro-Epsilon, kterými jsou 29xx-10/BL a 29xx-25/BL, modrý laser.","OEM-Produkte von Micro-Epsilon, d. h. 29xx-10/BL und 29xx-25/BL, blauer Laser","Produits OEM de Micro-Epsilon : 29xx-10/BL et 29xx-25/BL, laser bleu.","A Micro-Epsilon OEM termékei, amelyek a 29xx-10/BL és a 29xx-25/BL, kék lézerrel.","Prodotti OEM di Micro-Epsilon, ovvero 29xx-10/BL e 29xx-25/BL, con laser blu.","OEM-producten van Micro-Epsilon: 29xx-10/BL en 29xx-25/BL, blauwe laser.","Produkty OEM firmy Micro-Epsilon, czyli 29xx-10/BL i 29xx-25/BL, niebieski laser",,\n \
467,"Medium range with accuracy specifications, telecentric optics, green laser; speed and data points are improved","Střední dosah se specifikacemi přesnosti, telecentrická optika, zelený laser; rychlost a datové body jsou vylepšeny.","Mittlere Reichweite mit Genauigkeitsangaben, telezentrischer Optik, grünem Laser; Geschwindigkeit und Datenpunkte werden verbessert","Moyenne portée avec spécifications de précision, optique télécentrique, laser vert ; la vitesse et les points de données sont améliorés.","Közepes hatótávolságú, pontossági specifikációkkal, telecentrikus optikával, zöld lézerrel; a sebesség és az adatpontok javultak.","Medio raggio con specifiche di precisione, ottica telecentrica, laser verde; velocità e punti dati migliorati.","Medium range met nauwkeurigheidsspecificaties, telecentrische optiek, groene laser; snelheid en datapunten zijn verbeterd","Średni zasięg ze specyfikacją dokładności, optyka telecentryczna, zielony laser; prędkość i punkty danych są ulepszone",,\n \
468,Released in January 2021; maximum speed is up to 4 kHz; the processing is done in the sensor head,Vydáno v lednu 2021; maximální rychlost je až 4 kHz; zpracování probíhá v hlavě senzoru,Markteinführung im Januar 2021; die Höchstgeschwindigkeit beträgt bis zu 4 kHz; die Verarbeitung findet im Sensorkopf statt,Sortie en janvier 2021 ; la vitesse maximale est de 4 kHz; le traitement est effectué dans la tête du capteur,Megjelenés 2021 januárjában; a maximális sebesség legfeljebb 4 kHz; a feldolgozás az érzékelőfejben történik,Rilasciato nel gennaio 2021; la velocità massima è fino a 4 kHz; l'elaborazione avviene nella testa del sensore,Uitgebracht in januari 2021; maximale snelheid is tot 4 kHz; de verwerking gebeurt in de sensorkop,Wypuszczony w styczniu 2021 roku; maksymalna prędkość wynosi do 4 kHz; przetwarzanie odbywa się w głowicy czujnika,,\n \
469,High-speed models available,K dispozici jsou vysokorychlostní modely,Hochgeschwindigkeitsmodelle verfügbar,Modèles à grande vitesse disponibles,Nagy sebességű modellek is rendelkezésre állnak,Disponibili modelli ad alta velocità,Modellen met hoge snelheid beschikbaar,Dostępne modele o dużej prędkości,,\n \
470,"Blue laser and short range models available, more data points than the 2600","K dispozici modrý laser a modely s krátkým dosahem, více datových bodů než u modelu 2600","Blauer Laser und Modelle mit kurzer Reichweite verfügbar, mehr Datenpunkten als das 2600","Modèles à laser bleu et à courte portée disponibles, plus de points de données que le 2600","Kék lézer és rövid hatótávolságú modellek kaphatók, több adatpont a 2600-ashoz képest","Disponibili modelli con laser blu e a corto raggio, più punti dati rispetto al 2600","Blauwe laser en modellen met kort bereik beschikbaar, meer datapunten dan de 2600","Dostępny niebieski laser i modele krótkiego zasięgu, więcej punktów danych niż w modelu 2600",,\n \
471,"Improved speed and accuracy, more data points than the 2900","Vylepšená rychlost a přesnost,  více datových bodů než u modelu 2900","Verbesserte Geschwindigkeit und Genauigkeit, mehr Datenpunkten als das 2900","Vitesse et précision améliorées, plus de de points de données que le 2900","Javított sebesség és pontosság, több adatpont a 2900-ashoz képest","Velocità e precisione migliorate, più punti dati rispetto al 2900","Verbeterde snelheid en nauwkeurigheid, meer datapunten dan de 2900","Zwiększona prędkość i dokładność, więcej punktów danych niż w modelu 2900",,\n \
472,Smallest model for tight spaces; Z measurement range is up to ±200 mm,Nejmenší model pro stísněné prostory; rozsah měření Z je až ±200 mm.,Kleinstes Modell für enge Räume; Z-Messbereich bis zu ±200 mm,Modèle le plus petit pour les espaces restreints ; plage de mesure Z jusqu'à ±200 mm,A legkisebb modell szűk helyekre; a Z mérési tartomány akár ±200 mm is lehet,Modello più piccolo per spazi ristretti; campo di misura Z fino a ±200 mm,Kleinste model voor krappe ruimtes; Z-meetbereik tot ±200 mm,Najmniejszy model dla ciasnych przestrzeni; zakres pomiaru Z wynosi do ±200 mm,,\n \
473,"Long range models, 3R/3B blue laser added; Z measurement range is up to ±600 mm","Modely s dlouhým dosahem, přidán modrý laser 3R/3B; rozsah měření Z je až ±600 mm.","Modelle mit großer Reichweite, zusätzlich mit blauem Laser 3R/3B; Z-Messbereich bis zu ±600 mm","Modèles à longue portée, ajout d'un laser bleu 3R/3B ; la plage de mesure de l'axe Z peut atteindre ±600 mm","Nagy hatótávolságú modellek, 3R/3B kék lézerrel kiegészítve; a Z mérési tartomány akár ±600 mm is lehet.","Modelli a lunga portata, con l'aggiunta del laser blu 3R/3B; campo di misura Z fino a ±600 mm","Modellen met groot bereik, 3R/3B blauwe laser toegevoegd; Z-meetbereik tot ±600 mm","Modele o dużym zasięgu, dodatkowo niebieski laser 3R/3B; zakres pomiaru Z wynosi do ±600 mm",,\n \
474,"High precision models, larger number of data points and higher speed","Modely s vysokou přesností, větší počet datových bodů a vyšší rychlost","Hochpräzisionsmodelle, größere Anzahl von Datenpunkten und höhere Geschwindigkeit","Modèles de haute précision, plus grand nombre de points de données et vitesse plus élevée","Nagy pontosságú modellek, nagyobb számú adatpont és nagyobb sebesség","Modelli ad alta precisione, maggior numero di punti dati e velocità superiore","Modellen met hoge precisie, groter aantal datapunten en hogere snelheid","Modele o wysokiej precyzji, większa liczba punktów danych i większa prędkość",,\n \
475,"Middle to ultra-long range models, up to +/-750 mm.","Modely se středním až velmi dlouhým dosahem, až +/-750 mm.","Modelle mit mittlerer bis sehr großer Reichweite, bis zu +/-750 mm.","Modèles à moyenne et très longue portée, jusqu'à +/-750 mm.","Közepes és ultranagy hatótávolságú modellek, akár +/-750 mm.","Modelli a medio e lunghissimo raggio, fino a +/-750 mm.","Modellen met middelgroot tot ultralang bereik, tot +/-750 mm.","Modele o średnim i bardzo dużym zasięgu, do +/-750 mm.",,\n \
476,Almost same specifications as MLWL_1x2; UV laser with 375 nm wavelength added,Téměř stejné specifikace jako MLWL_1x2; přidán UV laser s vlnovou délkou 375 nm.,Fast die gleichen Spezifikationen wie MLWL_1x2; UV-Laser mit 375 nm Wellenlänge hinzugefügt,Presque les mêmes spécifications que le MLWL_1x2 ; ajout d'un laser UV d'une longueur d'onde de 375 nm.,Az MLWL_1x2 modellel szinte azonos specifikációk; 375 nm hullámhosszú UV lézerrel kiegészítve.,Quasi le stesse specifiche di MLWL_1x2; aggiunta di un laser UV con lunghezza d'onda di 375 nm.,Bijna dezelfde specificaties als MLWL_1x2; UV laser met 375 nm golflengte toegevoegd.,Prawie taka sama specyfikacja jak MLWL_1x2; dodano laser UV o długości fali 375 nm.,,\n \
477,"Just like a camera and a laser source, no accuracy specifications","Stejně jako kamera a laserový zdroj, žádné specifikace přesnosti","Wie eine Kamera und eine Laserquelle, keine Genauigkeitsangaben","Comme une caméra et une source laser, aucune spécification de précision.","Csak úgy, mint egy kamera és egy lézerforrás, nincsenek pontossági specifikációk","Come una fotocamera e una sorgente laser, nessuna specifica di precisione.","Gewoon een camera en een laserbron, geen nauwkeurigheidsspecificaties","Po prostu kamera i źródło lasera, brak specyfikacji dotyczących dokładności",,\n \
478,"It became a sensor shape from Ranger, it will be discontinued","Stal se z něj tvar senzoru od Rangeru, bude ukončen","Es wurde eine Sensorform von Ranger, sie wird nicht mehr hergestellt","Il est devenu une forme de capteur à partir de Ranger, il sera abandonné.","A Rangerből lett érzékelőforma, megszűnik a gyártása","Diventato un sensore di forma da Ranger, verrà dismesso","Het werd een sensorvorm van Ranger, het zal worden stopgezet","Stał się kształtem czujnika od Rangera, będzie wycofany z produkcji",,\n \
479,"Gigabit 3D vision for tough environments, wide measurement with widths up to 1.5 m","Gigabitové 3D vidění pro náročné prostředí, široké měření s šířkou až 1,5 m","Gigabit 3D-Vision für raue Umgebungen, breite Messung mit Breiten bis zu 1,5 m","Vision 3D Gigabit pour les environnements difficiles, mesures étendues avec des largeurs allant jusqu'à 1,5 m","Gigabites 3D látás nehéz környezetekhez, széles mérés akár 1,5 m-es szélességgel","Visione 3D Gigabit per ambienti difficili, misurazione ampia con larghezza fino a 1,5 m","Gigabit 3D vision voor moeilijke omgevingen, brede meting met breedtes tot 1,5 m","Gigabitowa wizja 3D dla trudnych środowisk, szeroki pomiar o szerokości do 1,5 m",,\n \
480,"Updated from IVC, but still no accuracy specifications; it is the recommended model instead of IVC","Aktualizováno z IVC, ale stále bez specifikací přesnosti; je to doporučený model místo IVC","Aktualisiert von IVC, aber immer noch keine Genauigkeitsspezifikationen; es ist das empfohlene Modell anstelle von IVC","Mise à jour de l'IVC, mais toujours pas de spécifications de précision ; c'est le modèle recommandé à la place de l'IVC.","IVC-ből frissült, de még mindig nincsenek pontossági specifikációk; ez az ajánlott modell az IVC helyett","Aggiornato da IVC, ma ancora senza specifiche di accuratezza; è il modello consigliato al posto di IVC","Bijgewerkt van IVC, maar nog steeds geen nauwkeurigheidsspecificaties; het is het aanbevolen model in plaats van IVC","Zaktualizowany z IVC, ale nadal brak specyfikacji dokładności; jest to zalecany model zamiast IVC",,\n \
481,"Small camera with profile data, no accuracy specifications","Malá kamera s profilovými daty, bez specifikací přesnosti","Kleine Kamera mit Profildaten, keine Genauigkeitsangaben","Petite caméra avec données de profil, pas de spécifications de précision","Kisméretű kamera profiladatokkal, nincs pontossági specifikáció","Telecamera di piccole dimensioni con dati di profilo, senza specifiche di precisione","Kleine camera met profielgegevens, geen nauwkeurigheidsspecificaties","Mała kamera z danymi profilowymi, brak specyfikacji dokładności",,\n \
482,reserved for competitors,,,,,,,,,\n \
483,reserved for competitors,,,,,,,,,\n \
484,reserved for competitors,,,,,,,,,\n \
485,reserved for competitors,,,,,,,,,\n \
486,reserved for competitors,,,,,,,,,\n \
487,reserved for competitors,,,,,,,,,\n \
488,reserved for competitors,,,,,,,,,\n \
489,reserved for competitors,,,,,,,,,\n \
490,reserved for competitors,,,,,,,,,\n \
491,reserved for competitors,,,,,,,,,\n \
492,reserved for competitors,,,,,,,,,\n \
493,reserved for competitors,,,,,,,,,\n \
494,reserved for competitors,,,,,,,,,\n \
495,reserved for competitors,,,,,,,,,\n \
496,reserved for competitors,,,,,,,,,\n \
497,reserved for competitors,,,,,,,,,\n \
498,reserved for competitors,,,,,,,,,\n \
499,reserved for competitors,,,,,,,,,\n \
500,reserved for misc,,,,,,,,,\n \
501,reserved for misc,,,Logiciel & Drivers et Sample programs,,,,,,\n \
502,reserved for misc,,,Manuels,,,,,,\n \
503,reserved for misc,,,,,,,,,\n \
504,reserved for misc,,,,,,,,,\n \
505,reserved for misc,,,,,,,,,\n \
506,reserved for misc,,,,,,,,,\n \
507,reserved for misc,,,,,,,,,\n \
508,reserved for misc,,,,,,,,,\n \
509,reserved for misc,,,,,,,,,\n \
510,reserved for misc,,,,,,,,,\n \
511,reserved for misc,,,,,,,,,\n \
512,reserved for misc,,,,,,,,,\n \
513,reserved for misc,,,,,,,,,\n \
514,reserved for misc,,,,,,,,,\n \
515,reserved for misc,,,,,,,,,\n \
516,reserved for misc,,,,,,,,,\n \
517,reserved for misc,,,,,,,,,\n \
518,reserved for misc,,,,,,,,,\n \
519,reserved for misc,,,,,,,,,\n \
520,reserved for misc,,,,,,,,,\n \
521,reserved for misc,,,,,,,,,\n \
522,reserved for misc,,,,,,,,,\n \
523,reserved for misc,,,,,,,,,\n \
524,reserved for misc,,,,,,,,,\n \
525,reserved for misc,,,,,,,,,\n \
526,reserved for misc,,,,,,,,,\n \
527,reserved for misc,,,,,,,,,\n \
528,reserved for misc,,,,,,,,,\n \
529,reserved for misc,,,,,,,,,\n \
530,reserved for misc,,,,,,,,,\n \
531,reserved for misc,,,,,,,,,\n \
532,reserved for misc,,,,,,,,,\n \
533,reserved for misc,,,,,,,,,\n \
534,reserved for misc,,,,,,,,,\n \
535,reserved for misc,,,,,,,,,\n \
536,reserved for misc,,,,,,,,,\n \
537,reserved for misc,,,,,,,,,\n \
538,reserved for misc,,,,,,,,,\n \
539,reserved for misc,,,,,,,,,\n \
540,reserved for misc,,,,,,,,,\n \
541,reserved for misc,,,,,,,,,\n \
542,reserved for misc,,,,,,,,,\n \
543,reserved for misc,,,,,,,,,\n \
544,reserved for misc,,,,,,,,,\n \
545,reserved for misc,,,,,,,,,\n \
546,reserved for misc,,,,,,,,,\n \
547,reserved for misc,,,,,,,,,\n \
548,reserved for misc,,,,,,,,,\n \
549,reserved for misc,,,,,,,,,\n \
550,reserved for misc,,,,,,,,,\n \
551,reserved for misc,,,,,,,,,\n \
552,reserved for misc,,,,,,,,,\n \
553,reserved for misc,,,,,,,,,\n \
554,reserved for misc,,,,,,,,,\n \
555,reserved for misc,,,,,,,,,\n \
556,reserved for misc,,,,,,,,,\n \
557,reserved for misc,,,,,,,,,\n \
558,reserved for misc,,,,,,,,,\n \
559,reserved for misc,,,,,,,,,\n \
560,reserved for misc,,,,,,,,,\n \
561,reserved for misc,,,,,,,,,\n \
562,reserved for misc,,,,,,,,,\n \
563,reserved for misc,,,,,,,,,\n \
564,reserved for misc,,,,,,,,,\n \
565,reserved for misc,,,,,,,,,\n \
566,reserved for misc,,,,,,,,,\n \
567,reserved for misc,,,,,,,,,\n \
568,reserved for misc,,,,,,,,,\n \
569,reserved for misc,,,,,,,,,\n \
570,reserved for misc,,,,,,,,,\n \
571,reserved for misc,,,,,,,,,\n \
572,reserved for misc,,,,,,,,,\n \
573,reserved for misc,,,,,,,,,\n \
574,reserved for misc,,,,,,,,,\n \
575,reserved for misc,,,,,,,,,\n \
576,reserved for misc,,,,,,,,,\n \
577,reserved for misc,,,,,,,,,\n \
578,reserved for misc,,,,,,,,,\n \
579,reserved for misc,,,,,,,,,\n \
580,reserved for misc,,,,,,,,,\n \
581,reserved for misc,,,,,,,,,\n \
582,reserved for misc,,,,,,,,,\n \
583,reserved for misc,,,,,,,,,\n \
584,reserved for misc,,,,,,,,,\n \
585,reserved for misc,,,,,,,,,\n \
586,reserved for misc,,,,,,,,,\n \
587,reserved for misc,,,,,,,,,\n \
588,reserved for misc,,,,,,,,,\n \
589,reserved for misc,,,,,,,,,\n \
590,reserved for misc,,,,,,,,,\n \
591,reserved for misc,,,,,,,,,\n \
592,reserved for misc,,,,,,,,,\n \
593,reserved for misc,,,,,,,,,\n \
594,reserved for misc,,,,,,,,,\n \
595,reserved for misc,,,,,,,,,\n \
596,reserved for misc,,,,,,,,,\n \
597,reserved for misc,,,,,,,,,\n \
598,reserved for misc,,,,,,,,,\n \
599,reserved for misc,,,,,,,,,\n \
600,reserved for misc,,,,,,,,,\n \
601,reserved for misc,,,,,,,,,\n \
602,reserved for misc,,,,,,,,,\n \
603,reserved for misc,,,,,,,,,\n \
604,reserved for misc,,,,,,,,,\n \
605,reserved for misc,,,,,,,,,\n \
606,reserved for misc,,,,,,,,,\n \
607,reserved for misc,,,,,,,,,\n \
608,reserved for misc,,,,,,,,,\n \
609,reserved for misc,,,,,,,,,\n \
610,reserved for misc,,,,,,,,,\n \
611,reserved for misc,,,,,,,,,\n \
612,reserved for misc,,,,,,,,,\n \
613,reserved for misc,,,,,,,,,\n \
614,reserved for misc,,,,,,,,,\n \
615,reserved for misc,,,,,,,,,\n \
616,reserved for misc,,,,,,,,,\n \
617,reserved for misc,,,,,,,,,\n \
618,reserved for misc,,,,,,,,,\n \
619,reserved for misc,,,,,,,,,\n \
620,reserved for misc,,,,,,,,,\n \
621,reserved for misc,,,,,,,,,\n \
622,reserved for misc,,,,,,,,,\n \
623,reserved for misc,,,,,,,,,\n \
624,reserved for misc,,,,,,,,,\n \
625,reserved for misc,,,,,,,,,\n \
626,reserved for misc,,,,,,,,,\n \
627,reserved for misc,,,,,,,,,\n \
628,reserved for misc,,,,,,,,,\n \
629,reserved for misc,,,,,,,,,\n \
630,reserved for misc,,,,,,,,,\n \
631,reserved for misc,,,,,,,,,\n \
632,reserved for misc,,,,,,,,,\n \
633,reserved for misc,,,,,,,,,\n \
634,reserved for misc,,,,,,,,,\n \
635,reserved for misc,,,,,,,,,\n \
636,reserved for misc,,,,,,,,,\n \
637,reserved for misc,,,,,,,,,\n \
638,reserved for misc,,,,,,,,,\n \
639,reserved for misc,,,,,,,,,\n \
640,reserved for misc,,,,,,,,,\n \
641,reserved for misc,,,,,,,,,\n \
642,reserved for misc,,,,,,,,,\n \
643,reserved for misc,,,,,,,,,\n \
644,reserved for misc,,,,,,,,,\n \
645,reserved for misc,,,,,,,,,\n \
646,reserved for misc,,,,,,,,,\n \
647,reserved for misc,,,,,,,,,\n \
648,reserved for misc,,,,,,,,,\n \
649,reserved for misc,,,,,,,,,\n \
650,reserved for misc,,,,,,,,,\n \
651,reserved for misc,,,,,,,,,\n \
652,reserved for misc,,,,,,,,,\n \
653,reserved for misc,,,,,,,,,\n \
654,reserved for misc,,,,,,,,,\n \
655,reserved for misc,,,,,,,,,\n \
656,reserved for misc,,,,,,,,,\n \
657,reserved for misc,,,,,,,,,\n \
658,reserved for misc,,,,,,,,,\n \
659,reserved for misc,,,,,,,,,\n \
660,reserved for misc,,,,,,,,,\n \
661,reserved for misc,,,,,,,,,\n \
662,reserved for misc,,,,,,,,,\n \
663,reserved for misc,,,,,,,,,\n \
664,reserved for misc,,,,,,,,,\n \
665,reserved for misc,,,,,,,,,\n \
666,reserved for misc,,,,,,,,,\n \
667,reserved for misc,,,,,,,,,\n \
668,reserved for misc,,,,,,,,,\n \
669,reserved for misc,,,,,,,,,\n \
670,reserved for misc,,,,,,,,,\n \
671,reserved for misc,,,,,,,,,\n \
672,reserved for misc,,,,,,,,,\n \
673,reserved for misc,,,,,,,,,\n \
674,reserved for misc,,,,,,,,,\n \
675,reserved for misc,,,,,,,,,\n \
676,reserved for misc,,,,,,,,,\n \
677,reserved for misc,,,,,,,,,\n \
678,reserved for misc,,,,,,,,,\n \
679,reserved for misc,,,,,,,,,\n \
680,reserved for misc,,,,,,,,,\n \
681,reserved for misc,,,,,,,,,\n \
682,reserved for misc,,,,,,,,,\n \
683,reserved for misc,,,,,,,,,\n \
684,reserved for misc,,,,,,,,,\n \
685,reserved for misc,,,,,,,,,\n \
686,reserved for misc,,,,,,,,,\n \
687,reserved for misc,,,,,,,,,\n \
688,reserved for misc,,,,,,,,,\n \
689,reserved for misc,,,,,,,,,\n \
690,reserved for misc,,,,,,,,,\n \
691,reserved for misc,,,,,,,,,\n \
692,reserved for misc,,,,,,,,,\n \
693,reserved for misc,,,,,,,,,\n \
694,reserved for misc,,,,,,,,,\n \
695,reserved for misc,,,,,,,,,\n \
696,reserved for misc,,,,,,,,,\n \
697,reserved for misc,,,,,,,,,\n \
698,reserved for misc,,,,,,,,,\n \
699,reserved for misc,,,,,,,,,\n \
700,reserved for misc,,,,,,,,,\n \
701,reserved for misc,,,,,,,,,\n \
702,reserved for misc,,,,,,,,,\n \
703,reserved for misc,,,,,,,,,\n \
704,reserved for misc,,,,,,,,,\n \
705,reserved for misc,,,,,,,,,\n \
706,reserved for misc,,,,,,,,,\n \
707,reserved for misc,,,,,,,,,\n \
708,reserved for misc,,,,,,,,,\n \
709,reserved for misc,,,,,,,,,\n \
710,reserved for misc,,,,,,,,,\n \
711,reserved for misc,,,,,,,,,\n \
712,reserved for misc,,,,,,,,,\n \
713,reserved for misc,,,,,,,,,\n \
714,reserved for misc,,,,,,,,,\n \
715,reserved for misc,,,,,,,,,\n \
716,reserved for misc,,,,,,,,,\n \
717,reserved for misc,,,,,,,,,\n \
718,reserved for misc,,,,,,,,,\n \
719,reserved for misc,,,,,,,,,\n \
720,reserved for misc,,,,,,,,,\n \
721,reserved for misc,,,,,,,,,\n \
722,reserved for misc,,,,,,,,,\n \
723,reserved for misc,,,,,,,,,\n \
724,reserved for misc,,,,,,,,,\n \
725,reserved for misc,,,,,,,,,\n \
726,reserved for misc,,,,,,,,,\n \
727,reserved for misc,,,,,,,,,\n \
728,reserved for misc,,,,,,,,,\n \
729,reserved for misc,,,,,,,,,\n \
730,reserved for misc,,,,,,,,,\n \
731,reserved for misc,,,,,,,,,\n \
732,reserved for misc,,,,,,,,,\n \
733,reserved for misc,,,,,,,,,\n \
734,reserved for misc,,,,,,,,,\n \
735,reserved for misc,,,,,,,,,\n \
736,reserved for misc,,,,,,,,,\n \
737,reserved for misc,,,,,,,,,\n \
738,reserved for misc,,,,,,,,,\n \
739,reserved for misc,,,,,,,,,\n \
740,reserved for misc,,,,,,,,,\n \
741,reserved for misc,,,,,,,,,\n \
742,reserved for misc,,,,,,,,,\n \
743,reserved for misc,,,,,,,,,\n \
744,reserved for misc,,,,,,,,,\n \
745,CV,CV,CV,CV,CV,CV,CV,CV,,\n \
746,FD-X,FD-X,FD-X,FD-X,FD-X,FD-X,FD-X,FD-X,,\n \
747,GS,GS,GS,GS,GS,GS,GS,GS,,\n \
748,IM,IM,IM,IM,IM,IM,IM,IM,,\n \
749,IV,IV,IV,IV,IV,IV,IV,IV,,\n \
750,IX,IX,IX,IX,IX,IX,IX,IX,,\n \
751,XG,XG,XG,XG,XG,XG,XG,XG,,\n \
752,"MD-X, MD-U","MD-X, MD-U","MD-X, MD-U","MD-X, MD-U","MD-X, MD-U","MD-X, MD-U","MD-X, MD-U","MD-X, MD-U",,\n \
753,SR,SR,SR,SR,SR,SR,SR,SR,,\n \
754,SR-G,SR-G,SR-G,SR-G,SR-G,SR-G,SR-G,SR-G,,\n \
755,VHX,VHX,VHX,VHX,VHX,VHX,VHX,VHX,,\n \
756,VK X,VK X,VK X,VK X,VK X,VK X,VK X,VK X,,\n \
757,CL,CL,CL,CL,CL,CL,CL,CL,,\n \
758,LJ,LJ,LJ,LJ,LJ,LJ,LJ,LJ,,\n \
759,VR,VR,VR,VR,VR,VR,VR,VR,,\n \
760,reserved for ILS information,,,,,,,,,\n \
761,reserved for ILS information,,,,,,,,,\n \
762,reserved for ILS information,,,,,,,,,\n \
763,reserved for ILS information,,,,,,,,,\n \
764,reserved for ILS information,,,,,,,,,\n \
765,reserved for ILS information,,,,,,,,,\n \
766,reserved for ILS information,,,,,,,,,\n \
767,reserved for ILS information,,,,,,,,,\n \
768,reserved for ILS information,,,,,,,,,\n \
769,reserved for ILS information,,,,,,,,,\n \
770,reserved for ILS information,,,,,,,,,\n \
771,reserved for ILS information,,,,,,,,,\n \
772,reserved for ILS information,,,,,,,,,\n \
773,reserved for ILS information,,,,,,,,,\n \
774,reserved for ILS information,,,,,,,,,\n \
775,reserved for ILS information,,,,,,,,,\n \
776,reserved for ILS information,,,,,,,,,\n \
777,reserved for ILS information,,,,,,,,,\n \
778,reserved for ILS information,,,,,,,,,\n \
779,reserved for ILS information,,,,,,,,,\n \
780,reserved for ILS information,,,,,,,,,\n \
781,reserved for ILS information,,,,,,,,,\n \
782,reserved for ILS information,,,,,,,,,\n \
783,reserved for ILS information,,,,,,,,,\n \
784,reserved for ILS information,,,,,,,,,\n \
785,reserved for ILS information,,,,,,,,,\n \
786,reserved for ILS information,,,,,,,,,\n \
787,reserved for ILS information,,,,,,,,,\n \
788,reserved for ILS information,,,,,,,,,\n \
789,reserved for ILS information,,,,,,,,,\n \
790,reserved for ILS information,,,,,,,,,\n \
791,reserved for ILS information,,,,,,,,,\n \
792,reserved for ILS information,,,,,,,,,\n \
793,,,,SharePoint MEA,,,,,,\n \
794,Direction,Směr,Richtung,Direction,Irány,Direzione,Richting,Kierunek,,\n \
795,Model,Modelka,Modell,Modèle,Modell,Modello,Model,Model,,\n \
796,Contents,Obsah,Inhalt,Contenu,Tartalom,Contenuti,Inhoud,Zawartość,,\n \
797,Target,Cílová,Ziel,Cible,Célpont,Bersaglio,Doelwit,Cel,,\n \
798,Scanning data,Skenovací data,Scandaten,Données de balayage,Szkennelési adatok,Dati di scansione,Scangegevens,Dane skanowania,,\n \
799,Linearity,Linearita,Linearität,Linéarité,Linearitás,Linearità,Lineariteit,Liniowość,,\n \
800,Angle characteristics,Úhlové charakteristiky,Winkeleigenschaften,Caractéristiques angulaires,Szögjellemzők,Caratteristiche dell'angolo,Hoek-karakteristieken,Charakterystyka kąta,,\n \
801,White plastic,Bílý plast,Weißer Kunststoff,Plastique blanc,Fehér műanyag,Plastica bianca,Wit kunststof,Biały plastik,,\n \
802,White ceramic,Bílá keramika,Weiße Keramik,Céramique blanche,Fehér kerámia,Ceramica bianca,Wit keramiek,Biała ceramika,,\n \
803,Black rubber,Černá guma,Schwarzer Gummi,Caoutchouc noir,Fekete gumi,Gomma nera,Zwart rubber,Czarna gumka,,\n \
804,Brushed metal,Broušený kov,Gebürstetes Metall,Métal brossé,Csiszolt fém,Metallo spazzolato,Geborsteld metaal,Metal szczotkowany,,\n \
805,Matte finish,Matný povrch,Mattes Finish,Fini mat,Matt,Finitura opaca,Matte afwerking,Matowe wykończenie,,\n \
806,Mirror,Zrcadlo,Spiegel,Miroir,Tükör,Specchio,Spiegel,Lustro,,\n \
807,Glass,Sklenka,Glas,Verre,Üveg,Bicchiere,Glas,Szkło,,\n \
808,Export Controlled Product,Výrobek podléhající kontrole vývozu,Exportkontrolliertes Produkt,Produit sous contrôle d'exportation,Export-ellenőrzött termék,Prodotto a esportazione controllata,Exportgecontroleerd product,Produkt kontrolowany w wywozie,,\n \
809,Yes,Ano,Ja,Oui,Igen,Sì,Ja,Tak,,\n \
810,No,Ne,Nein,Non,Nem,No,Nee,Nie,,\n \
811,Type,Typ,Typ,Type,Típus,Tipo,Type,Typ,,\n \
812,Quad,Čtyřbodový typ,Vierfach-Typ,Quad,Quad,Quad,Quad,Typ poczwórny,,\n \
813,Focused Spot,Typ s malým bodem,Fokussierter Lichtpunkt,Spot focalisé,Fókuszált pont,Spot focalizzato,Geconcentreerd spot,Typ punktowy,,\n \
814,Reference Distance,Referenční vzdálenost,Referenzabstand,Distance de référence,Referenciatávolság,Distanza di riferimento,Referentieafstand,Odległość referencyjna,,\n \
815,Mirror with angles,Zrcadlo s úhly,Spiegel mit Winkeln,Miroir avec angles,Tükör szögekkel,Specchio con angoli,Spiegel met hoeken,Lustro z kątami,,\n \
816,Distance from Receiver,Vzdálenost od přijímače,Entfernung vom Empfänger,Distance du récepteur,Távolság a vevőtől,Distanza dal ricevitore,Afstand tot ontvanger,Odległość od odbiornika,,\n \
817,T-R distance,Vzdálenost T-R,T-R-Entfernung,Distance T-R,T-R távolság,Distanza T-R,T-R afstand,Odległość T-R,,\n \
818,Comments,Komentáře,Kommentare,Commentaires,Megjegyzések,Commenti,Opmerkingen,Uwagi,,\n \
819,Repeatability,Opakovatelnost,Wiederholbarkeit,Répétabilité,Ismételhetőség,Ripetibilità,Herhaalbaarheid,Powtarzalność,,\n \
820,Linearity,Linearita,Linearität,Linéarité,Linearitás,Linearità,Lineariteit,Liniowość,,\n \
821,Measurement accuracy,Přesnost měření,Messgenauigkeit,Précision de la mesure,Mérési pontosság,Precisione di misura,Meetnauwkeurigheid,Dokładność pomiaru,,\n \
822,Measurement accuracy TR direction,Přesnost měření Směr TR,Messgenauigkeit TR-Richtung,Précision de mesure Direction TR,Mérési pontosság TR irány,Precisione di misura Direzione TR,Meetnauwkeurigheid TR-richting,Dokładność pomiaru Kierunek TR,,\n \
823,Gap,Mezera,Spalt,Fente,Rés,Spazio,Spleet,Szczelina,,\n \
824,Pin gauge,Válečkové měrka,Prüfstift,Pige,Mérőcsap,Spina di riscontro,Cylindrische penkaliber,Trzpień kontrolny,,\n \
825,Evaporated workpiece,Odpařený obrobek,Aufgedampftes Werkstück,Pièce évaporée,Párologtatott munkadarab,Pezzo evaporato,Ingedampt werkstuk,Odparowany element,,\n \
826,Diameter,Průměr,Durchmesser,Diamètre,Átmérő,Diametro,Diameter,Średnica,,\n \
827,Ultra-fine Diameter,Velmi jemný průměr,Ultrafein-Durchmesser,Diamètre ultra-fin,Ultrafinom átmérő,Diametro ultrafine,Ultrafijne diameter,Ultra-drobna średnica,,\n \
828,Diameter / Ultra-fine Diameter,Průměr / ultrajemný průměr,Durchmesser / Ultrafein-Durchmesser,Diamètre / Diamètre ultra-fin,Átmérő / ultrafinom átmérő,Diametro / Diametro ultrafine,Diameter / Ultrafijne diameter,Średnica / Ultra-drobna średnica,,\n \
829,Ultra-fine Gap,Ultrajemná mezera,Ultrafeiner Spalt,Fente ultrafine,Ultrafinom rés,Spazio ultrafine,Ultrafijne spleet,Ultra drobna szczelina,,\n \
830,Profile by distance,Profil podle vzdálenosti,Profil nach Entfernung,Profil par distance,Profil távolság szerint,Profilo per distanza,Profiel per afstand,Profil według odległości,,\n \
831,Average of all heights in X,Průměr všech výšek v X,Durchschnitt über alle Höhen in X,Moyenne de toutes les hauteurs en X,Az összes magasság átlaga X-ben,Media di tutte le altezze in X,Gemiddelde van alle hoogtes in X,Średnia wszystkich wysokości w X,,\n \
832,Expansion area: ON,Oblast rozšíření: ZAPNUTÝ,Erweiterungsbereich: EIN,Zone d'expansion : ON,Kiterjesztési tartomány: BE,Area di espansione: ACCESO,Uitbreidingsgebied: AAN,Obszar ekspansji: WŁĄCZONY,,\n \
833,"Expansion area: ON, Average of all heights in X","Oblast rozšíření: ZAPNUTÝ, Průměr všech výšek v X","Erweiterungsbereich: EIN, Durchschnitt über alle Höhen in X","Zone d'expansion : ON, Moyenne de toutes les hauteurs en X","Kiterjesztési tartomány: BE, Az összes magasság átlaga X-ben","Area di espansione: ACCESO, media di tutte le altezze in X","Uitbreidingsgebied: AAN, gemiddelde van alle hoogtes in X","Obszar rozszerzenia: WŁĄCZONY, Średnia wszystkich wysokości w X",,\n \
834,NEAR,BLÍZKO,NAH,PROCHE,KÖZEL,VICINO,DICHTBIJ,BLISKO,,\n \
835,FAR,DALEKO,FERN,LOIN,TÁVOL,LONTANO,VER,DALEKO,,\n \
836,"NEAR, Average of all heights in X","BLÍZKO, Průměr všech výšek v X","NAH, Durchschnitt über alle Höhen in X","PROCHE, Moyenne de toutes les hauteurs en X","KÖZEL, az összes magasság átlaga X-ben","VICINO, media di tutte le altezze in X","DICHTBIJ, gemiddelde van alle hoogtes in X","BLISKO, Średnia wszystkich wysokości w X",,\n \
837,White resin,Bílá pryskyřice,Weißes Harz,Résine blanche,Fehér gyanta,Resina bianca,Witte hars,Biała żywica,,\n \
838,Knife edge in the air,Hrana nože ve vzduchu,Messerkante in der Luft,Arête de couteau dans l'air,Kés éle a levegőben,Bordo di coltello in aria,Mesrand in de lucht,Krawędź noża w powietrzu,,\n \
839,White alumite plate,Bílá hliníková deska,Weiße Alumitplatte,Plaque d'alumine blanche,Fehér alumit lemez,Lastra di allumite bianca,Witte alumite plaat,Biała płyta alumitowa,,\n \
840,With small area,S malou plochou,Mit kleiner Fläche,Avec petite surface,Kis területtel,Con area piccola,Met klein gebied,Z małą powierzchnią,,\n \
841,With large area,S velkou plochou,Mit großer Fläche,Avec une grande surface,Nagy területtel,Con area grande,Met groot gebied,Z dużą powierzchnią,,\n \
842,X-axis,Osa X,X-Achse,Axe X,X-tengely,Asse X,X-as,Oś X,,\n \
843,Repeatability with different averaging,Opakovatelnost při různém průměrování,Wiederholbarkeit bei unterschiedlicher Mittelwertbildung,Répétabilité avec des moyennes différentes,Ismételhetőség különböző átlagolással,Ripetibilità con diverse medie,Herhaalbaarheid met verschillende gemiddelden,Powtarzalność przy różnym uśrednianiu,,\n \
844,Metal,Kov,Metall,Métal,Fém,Metallo,Metaal,Metal,,\n \
845,Measurement Value,Hodnota měření,Messwert,Valeur de mesure,Mérési érték,Valore di misurazione,Meetwaarde,Wartość pomiaru,,\n \
846,Profile,Profil,Profil,Profil,Profil,Profilo,Profiel,Profil,,\n \
847,Interface,Rozhraní,Schnittstelle,Interface,Felület,Interfaccia,Interface,Interfejs,,\n \
848,Maximum Speed,Maximální rychlost,Maximale Geschwindigkeit,Vitesse maximum,Maximális sebesség,Velocità massima,Maximale snelheid,Maksymalna prędkość,,\n \
849,Ethernet (DLL),Ethernet (DLL),Ethernet (DLL),Ethernet (DLL),Ethernet (DLL),Ethernet (DLL),Ethernet (DLL),Ethernet (biblioteka DLL),,\n \
850,Ethernet (TCP/IP),Ethernet (TCP/IP),Ethernet (TCP/IP),Ethernet (TCP/IP),Ethernet (TCP/IP),Ethernet (TCP/IP),Ethernet (TCP/IP),Ethernet (TCP/IP),,\n \
851,USB (DLL),USB (DLL),USB (DLL),USB (DLL),USB (DLL),USB (DLL),USB (DLL),USB (DLL),,\n \
852,LabVIEW (USB/Ethernet),LabVIEW (USB/Ethernet),LabVIEW (USB/Ethernet),LabVIEW (USB/Ethernet),LabVIEW (USB/Ethernet),LabVIEW (USB/Ethernet),LabVIEW (USB/Ethernet),LabVIEW (USB/Ethernet),,\n \
853,LabVIEW (USB),LabVIEW (USB),LabVIEW (USB),LabVIEW (USB),LabVIEW (USB),LabVIEW (USB),LabVIEW (USB),LabVIEW (USB),,\n \
854,Binary,Binární,Binär,Binaire,Bináris,Binario,Binair,Dwójkowy,,\n \
855,BCD / Binary,BCD / binární,BCD/Binär,BCD / Binaire,BCD / Bináris,BCD / binario,BCD / Binair,BCD / binarny,,\n \
856,BCD,BCD,BCD,DCB,BCD,BCD,BCD,BCD,,\n \
857,CC-Link,CC-Link,CC Link,CC-Link,CC-Link,CC Link,CC-Link,Łącze CC,,\n \
858,DeviceNet,DeviceNet,Geräte Netz,DeviceNet,DeviceNet,DeviceNet,DeviceNet,Sieć urządzeń,,\n \
859,Analog voltage,Analogové napětí,Analoge Spannung,Tension analogique,Analóg feszültség,Tensione analogica,Analoge spanning,Napięcie analogowe,,\n \
860,Analog current,Analogový proud,Analoger Strom,Courant analogique,Analóg áram,Corrente analogica,Analoge stroom,Prąd analogowy,,\n \
861,EtherNet/IP,EtherNet/IP,EtherNet/IP,EtherNet/IP,EtherNet/IP,Ethernet/IP,EtherNet/IP,EtherNet/IP,,\n \
862,Profinet,Profinet,Profinet,Profinet,Profinet,Profit,Profinet,Profinet,,\n \
863,RS-232C,RS-232C,RS-232C,RS-232C,RS-232C,RS-232C,RS-232C,RS-232C,,\n \
864,PLC-Link,PLC-Link,SPS-Link,PLC-Link,PLC-Link,Collegamento PLC,PLC-Link,PLC-Link,,\n \
865,Same as DLL,Stejné jako DLL,Gleich wie DLL,Identique à DLL,"Ugyanaz, mint a DLL",Uguale a DLL,Zelfde als DLL,To samo co DLL,,\n \
866,Same as sampling speed,Stejná jako vzorkovací rychlost,Gleich wie Abtastgeschwindigkeit,Identique à la vitesse d'échantillonnage,"Ugyanaz, mint a mintavételi sebesség",Uguale alla velocità di campionamento,Zelfde als bemonsteringssnelheid,Taka sama jak prędkość próbkowania,,\n \
867,Depends on the settings,Záleží na nastavení,Hängt von den Einstellungen ab,Dépend des paramètres,A beállításoktól függ,Dipende dalle impostazioni,Afhankelijk van de instellingen,Zależy od ustawień,,\n \
868,"5-65ms, depends on PLC","5-65 ms, závisí na PLC","5-65 ms, abhängig von der SPS","5-65ms, dépend du PLC","5-65 ms, PLC-től függően","5-65ms, dipende dal PLC","5-65ms, afhankelijk van PLC","5-65ms, zależy od PLC",,\n \
869,"1 head: 4 ms, 2 heads: 24 ms","1 hlava: 4 ms, 2 hlavy: 24 ms","1 Kopf: 4 ms, 2 Köpfe: 24 ms","1 tête : 4 ms, 2 têtes : 24 ms","1 fej: 4 ms, 2 fej: 24 ms","1 testina: 4 ms, 2 testine: 24 ms","1 kop: 4 ms, 2 koppen: 24 ms","1 głowica: 4 ms, 2 głowice: 24 ms",,\n \
870,"1 head: 10 ms, 2 heads: 20 ms","1 hlava: 10 ms, 2 hlavy: 20 ms","1 Kopf: 10 ms, 2 Köpfe: 20 ms","1 tête : 10 ms, 2 têtes : 20 ms","1 fej: 10 ms, 2 fej: 20 ms","1 testina: 10 ms, 2 testine: 20 ms","1 kop: 10 ms, 2 koppen: 20 ms","1 głowica: 10 ms, 2 głowice: 20 ms",,\n \
871,200 us + output interval x number of profile data items,200 us + výstupní interval x počet položek profilových dat,200 us + Ausgabeintervall x Anzahl der Profildatenelemente,200 us + intervalle de sortie x nombre d'éléments de données de profil,200 us + kimeneti intervallum x profil adatelemek száma,200 us + intervallo di output x numero di elementi di dati del profilo,200 us + uitvoerinterval x aantal profielgegevensitems,200 us + interwał wyjściowy x liczba elementów danych profilu,,\n \
872,,,,Plan,,,,,,\n \
873,,,,Planéité,,,,,,\n \
874,,,,Toutes les distances (prêt-centre-loin),,,,,,\n \
875,reserved for communication,,,Vitesse de sortie,,,,,,\n \
876,reserved for communication,,,,,,,,,\n \
877,reserved for communication,,,,,,,,,\n \
878,reserved for communication,,,,,,,,,\n \
879,reserved for communication,,,,,,,,,\n \
880,reserved for communication,,,,,,,,,\n \
881,reserved for communication,,,,,,,,,\n \
882,reserved for communication,,,,,,,,,\n \
883,reserved for communication,,,,,,,,,\n \
884,reserved for communication,,,,,,,,,\n \
885,reserved for communication,,,,,,,,,\n \
886,reserved for communication,,,,,,,,,\n \
887,reserved for communication,,,,,,,,,\n \
888,reserved for communication,,,,,,,,,\n \
889,reserved for communication,,,,,,,,,\n \
890,reserved for communication,,,,,,,,,\n \
891,reserved for communication,,,,,,,,,\n \
892,reserved for communication,,,,,,,,,\n \
893,reserved for communication,,,,,,,,,\n \
894,reserved for communication,,,,,,,,,\n \
895,Non-ECP Catalogue,Katalog mimo ECP,Nicht-ECP-Katalog,Catalogue non-ECP,Nem-ECP katalógus,Catalogo non ECP,Niet-ECP-catalogus,Katalog produktów innych niż ECP,,\n \
896,ECP Catalogue,Katalog ECP,ECP-Katalog,Catalogue ECP,ECP katalógus,Catalogo ECP,ECP Catalogus,Katalog ECP,,\n \
897,Non-ECP User's Manual,Uživatelská příručka mimo ECP,Nicht-ECP-Benutzerhandbuch,Manuel de l'utilisateur non-ECP,Nem ECP felhasználói kézikönyv,Manuale d'uso non ECP,Niet-ECP Gebruikershandleiding,Instrukcja obsługi dla urządzeń innych niż ECP,,\n \
898,ECP User's Manual,Uživatelská příručka ECP,ECP-Benutzerhandbuch,Manuel de l'utilisateur ECP,ECP felhasználói kézikönyv,Manuale d'uso ECP,ECP Gebruikershandleiding,Podręcznik użytkownika ECP,,\n \
899,Easy Setup Guide,Příručka pro snadné nastavení,Anleitung zur einfachen Einrichtung,Guide d'installation facile,Egyszerű beállítási útmutató,Guida alla configurazione facile,Eenvoudige installatiegids,Podręcznik łatwej konfiguracji,,\n \
900,SI-F80R Catalogue,SI-F80R Katalog,SI-F80R Katalog,Catalogue SI-F80R,SI-F80R katalógus,Catalogo SI-F80R,SI-F80R Catalogus,Katalog SI-F80R,,\n \
901,Catalogue,Katalog,Katalog,Catalogue,Katalógus,Catalogo,Catalogus,Katalog,,\n \
902,User's Manual,Uživatelská příručka,Benutzerhandbuch,Manuel de l'utilisateur,Felhasználói kézikönyv,Manuale d'uso,Gebruikershandleiding,Podręcznik użytkownika,,\n \
903,Calibration Certificate Sample,Vzor kalibračního certifikátu,Kalibrierungszertifikat-Muster,Exemple de certificat d'étalonnage,Kalibrálási tanúsítvány-minta,Campione del certificato di calibrazione,Voorbeeld van kalibratiecertificaat,Przykład certyfikatu kalibracji,,\n \
904,reserved for non-release products,,,,,,,,,\n \
905,reserved for non-release products,,,,,,,,,\n \
906,reserved for non-release products,,,,,,,,,\n \
907,reserved for non-release products,,,,,,,,,\n \
908,reserved for non-release products,,,,,,,,,\n \
909,reserved for non-release products,,,,,,,,,\n \
910,reserved for non-release products,,,,,,,,,\n \
911,reserved for non-release products,,,,,,,,,\n \
912,reserved for non-release products,,,,,,,,,\n \
913,reserved for non-release products,,,,,,,,,\n \
914,reserved for non-release products,,,,,,,,,\n \
915,reserved for non-release products,,,,,,,,,\n \
916,reserved for videos,,,Alignement épaisseur nouvelles têtes,,,,,,\n \
917,reserved for videos,,,Installation flexible et simple,,,,,,\n \
918,reserved for videos,,,Mesure défilement haute vitesse,,,,,,\n \
919,reserved for videos,,,Elimination des poussières,,,,,,\n \
920,reserved for videos,,,Détection des copeaux,,,,,,\n \
921,reserved for videos,,,Comparaison avec référence,,,,,,\n \
922,reserved for videos,,,Mesure large diamètre avec 2 têtes,,,,,,\n \
923,reserved for videos,,,Utilitaires,,,,,,\n \
924,reserved for videos,,,Combinaison,,,,,,\n \
925,reserved for videos,,,Champs large 124mm,,,,,,\n \
926,reserved for videos,,,Télécentricité ?,,,,,,\n \
927,reserved for videos,,,Eclairage télécentrique ?,,,,,,\n \
928,reserved for videos,,,Recepteur télécentrique ?,,,,,,\n \
929,reserved for videos,,,Stitching d'images,,,,,,\n \
930,reserved for videos,,,Recomposition de profils,,,,,,\n \
931,reserved for videos,,,Transformée circulaire,,,,,,\n \
932,reserved for videos,,,Transformée circulaire OCR,,,,,,\n \
933,reserved for videos,,,Nuage de points,,,,,,\n \
934,reserved for videos,,,Inspection à 360°,,,,,,\n \
935,reserved for videos,,,Image de haute précision et fidélité,,,,,,\n \
936,reserved for videos,,,Contrôle de dépose de joint,,,,,,\n \
937,reserved for videos,,,Choc sur roulement,,,,,,\n \
938,reserved for videos,,,Contrôle soudure,,,,,,\n \
939,reserved for videos,,,Choc plaquette frein,,,,,,\n \
940,reserved for videos,,,Supression des reflets irréguliers,,,,,,\n \
941,reserved for videos,,,Conservation de la forme d'origine,,,,,,\n \
942,reserved for videos,,,Inspection de pins de connecteur,,,,,,\n \
943,reserved for videos,,,Fonction suppresion d'angle mort,,,,,,\n \
944,reserved for videos,,,Fonction élimination des vibrations,,,,,,\n \
945,reserved for videos,,,Contrôle 3D embarqué sur robot,,,,,,\n \
946,reserved for videos,,,Résistance aux variations de lumière ambiante,,,,,,\n \
947,reserved for videos,,,Mesure + Contrôle avec 1 seul appareil,,,,,,\n \
948,reserved for videos,,,Détection stable sur tout état de surface,,,,,,\n \
949,reserved for videos,,,Une gamme complète de caméras 3D,,,,,,\n \
950,reserved for videos,,,Contrôle 3D de pièce présentée par un robot,,,,,,\n \
951,reserved for videos,,,Contrôle bord de ligne,,,,,,\n \
`
var lineNumber
var textToChange
var textToInsert
var changeCardContent
var headerContent
var documentLevel
var parentString
var rootFolderLocation

//////////////////////////////////////////////////////////////////////

//HELPER FUNCTIONS

//Fade In
fadeInEndCallback = (e) => {
    item.removeEventListener('animationEnd',fadeInEndCallback);
    //item.classList.remove('fadeIn');
}

//Pad text identifiers with 0-s
function padWithZero(num, targetLength) {
    return String(num).padStart(targetLength, '0');
  }

//Update current language on page
function updateLanguage(langString) {
    localStorage.setItem("prevLang",localStorage.getItem("lang"));
    localStorage.setItem("lang",langString);
    window.location.reload();
}

//Update current view type on page
function updateViewType(viewString) {
    localStorage.setItem("prevView",localStorage.getItem("view"));
    localStorage.setItem("view",viewString);
    window.location.reload();
}

//Update Sidebar Visibility (pinned/unpinned)
function updateSidebarVisibility(status) {
    var prtStr = localStorage.getItem("parentString");
    if(status=="pinned"){
        if(!!document.getElementById("sidebar")){
            document.getElementById("sidebar").classList.add("show");
            document.getElementById("sidebar").setAttribute("data-bs-scroll","true");
            document.getElementById("sidebar").setAttribute("data-bs-backdrop","false");
        }
        document.head.insertAdjacentHTML("beforeend",`<link id="backdropDisablerStyle" rel="stylesheet" href="`+prtStr+`css/disableSidebarFade.css">`)
        document.body.setAttribute("style","overflow: visible; padding-left: 15%;");
        if(!!document.getElementById("sandwichButton")){
            document.getElementById("sandwichButton").setAttribute("hidden","hidden");
        }
        if(!!document.getElementById("languageButton")){
            document.getElementById("languageButton").setAttribute("style","padding-left: 1.5em;");
        }
        if(!!document.getElementById("sideBarClose")){
            document.getElementById("sideBarClose").setAttribute("hidden","hidden");
        }
        if(!!document.getElementById("pinIcon")){
            document.getElementById("pinIcon").setAttribute("src",prtStr+"lib/img/icons/pin-fill.svg");
        }
        if(!!document.getElementById("pinButton")){
            document.getElementById("pinButton").setAttribute("href","javascript:updateSidebarVisibility('unpinned');")
        }
        localStorage.setItem("sidebarStatus","pinned");
    }
    else {
        if(!!document.getElementById("backdropDisablerStyle")){
            document.head.removeChild(document.getElementById("backdropDisablerStyle"));
        }
        document.body.setAttribute("style","overflow: visible; padding-left: 0%;");
        if(!!document.getElementById("sandwichButton")){
            document.getElementById("sandwichButton").removeAttribute("hidden");
        }
        if(!!document.getElementById("languageButton")){
            document.getElementById("languageButton").setAttribute("style","padding-left: 0.25em;");
        }
        if(!!document.getElementById("sideBarClose")){
            document.getElementById("sideBarClose").removeAttribute("hidden");
        }
        if(!!document.getElementById("pinIcon")){
            document.getElementById("pinIcon").setAttribute("src",prtStr+"lib/img/icons/pin-angle.svg");
        }
        if(!!document.getElementById("pinButton")){
            document.getElementById("pinButton").setAttribute("href","javascript:updateSidebarVisibility('pinned');")
        }
        localStorage.setItem("sidebarStatus","unpinned");
    }
}

//Helper function for calling Sidebar Visibility Updater on initial page load
function updateSidebarVisibilityCaller() {
    var status = "";
    if(!!localStorage.getItem("sidebarStatus")){
        status = localStorage.getItem("sidebarStatus");
    }
    else{
        status="unpinned";
        localStorage.setItem("sidebarStatus",status);
    }
    updateSidebarVisibility(status);
}

//Add & Remove Class from Element Helpers
function hasClass(ele,cls) {
  return !!ele.className.match(new RegExp('(\\s|^)'+cls+'(\\s|$)'));
}

function addClass(ele,cls) {
  if (!hasClass(ele,cls)) ele.className += " "+cls;
}

function removeClass(ele,cls) {
  if (hasClass(ele,cls)) {
    var reg = new RegExp('(\\s|^)'+cls+'(\\s|$)');
    ele.className=ele.className.replace(reg,' ');
  }
}

//Input field data fetcher
function fetchInput(elemId){
  if(!!document.getElementById(elemId)){
    var str = document.getElementById(elemId).value;
    var replacedStr = str.replaceAll('\\', '/');
    //console.log(replacedStr);
    document.getElementById(elemId).value = '';
    return replacedStr;
  }
  else {return 'undefined';}
}

// Function to reverse a string
function reverseString(str) {
  return str.split('').reverse().join('')
}

//Function to confirm going to Non-Release Products
function loadNonRelease(mainFolderString){
  if(confirm(`WARNING

Non-Release Products cannot be sold by default!

You must get confirmation from your IMM before proposing these to a client.

Do you wish to continue?`)){
    window.location=mainFolderString+`nonrelease.html`;
  }
}

//////////////////////////////////////////////////////////////////////

//MAIN FUNCTION, DOCUMENT READY

$(document).ready(function() {

    //Determine main folder level
    var mainFolderString="";
    for(let i = 0; i < documentLevel; i++){
        mainFolderString=mainFolderString+"../"
    }

    //Resource path calculation
    headerElement=document.head
    documentLevel=headerElement.dataset.doclevel;
    parentString="";
    for(let i = 0; i <= documentLevel; i++){
        parentString=parentString+"../";
    }
    localStorage.setItem("parentString",parentString);

    //Set absolute project root folder
    rootFolderLocation=document.location.href;
    rootFolderLocation=reverseString(rootFolderLocation);
    for(let k = 0; k <= (Number(documentLevel)+1); k++){
      var [discard, ...keep] = rootFolderLocation.split('/');
      rootFolderLocation=keep.join('/');
    }
    rootFolderLocation=reverseString(rootFolderLocation);
    localStorage.setItem("rootFolderLocation",rootFolderLocation);

    //Sidebar button and Language element generator
    var sideBarLanguage = `
          <!--Sidebar-->
          <div class="col-sm-auto lowFormat" style="padding-left: 1.5em; max-width:9vw;" id="sandwichButton">
            <img src="`+parentString+`lib/img/icons/list.svg" alt="side menu button" class="row lowFormat icon" data-bs-toggle="offcanvas" href="#sidebar" role="button" aria-controls="sidebar">
          </div>
          <!--Language-->
          <div class="col-sm-auto lowFormat btn-group" style="padding-left: 0.25em;" id="languageButton">
            <button id="currentLang" type="button" class="btn btn-primary dropdown-toggle" style="padding-left: 0.8em; padding-top: 0.22em; padding-bottom: 0.22em; border: hidden; max-width: 12vw;" data-bs-toggle="dropdown" aria-expanded="false">
              EN
            </button>
            <ul class="dropdown-menu">
              <li><a id="EN" class="dropdown-item" href="#" onclick="updateLanguage('EN');">EN</a></li>
              <li><a id="CZ" class="dropdown-item" href="#" onclick="updateLanguage('CZ');">CZ</a></li>
              <li><a id="DE" class="dropdown-item" href="#" onclick="updateLanguage('DE');">DE</a></li>
              <li><a id="FR" class="dropdown-item" href="#" onclick="updateLanguage('FR');">FR</a></li>
              <li><a id="HU" class="dropdown-item" href="#" onclick="updateLanguage('HU');">HU</a></li>
              <li><a id="IT" class="dropdown-item" href="#" onclick="updateLanguage('IT');">IT</a></li>
              <li><a id="NL" class="dropdown-item" href="#" onclick="updateLanguage('NL');">NL</a></li>
              <li><a id="PL" class="dropdown-item" href="#" onclick="updateLanguage('PL');">PL</a></li>
            </ul>
          </div>`
    if(!!document.getElementById("menu")){
        document.getElementById("menu").insertAdjacentHTML("afterbegin",sideBarLanguage);
    }

    //Title and Logo element generator
    if(!!document.getElementById("titleLogo")){
        var title = document.getElementById("titleLogo").dataset.title
        var titleLogoHtml=`
        <!--Title-->
        <div class="d-flex col my-auto justify-content-center">
          <h2 class="position-absolute top-50 start-50 translate-middle fs-1 text-nowrap" name="`+title+`" style="color:#e2001aff; max-width:33vw;"></h2>
        </div>
        <!--Keyence Logo-->
        <div class="d-flex col my-auto justify-content-end me-2" style="max-width:30vw; height:auto;">
          <div class="container-fluid d-flex justify-content-end">
            <a href="`+mainFolderString+`index.html">
                <img src="`+parentString+`lib/img/keyence-logo.svg" class="img-fluid h-100" alt="Keyence Company logo">
            </a>
          </div>
        </div>`
        document.getElementById("titleLogo").insertAdjacentHTML("beforebegin",titleLogoHtml);
    }

    //Horizontal bar generator
    if(!!document.getElementById("frame")){
        var horizontalBar = `    <div class="container-fluid mt-2 mb-2" style="background-color:#e2001aff; height: 2px;"></div>`
        document.getElementById("frame").insertAdjacentHTML("afterend",horizontalBar);
    }

    //Sidebar generator
    if(!!document.getElementById("sideBarWrapper")){
        var sideBar = `
        <div class="offcanvas offcanvas-start" data-bs-scroll="true" tabindex="-1" id="sidebar" aria-labelledby="002" style="width:15%; min-width:150px">
        <div class="offcanvas-header">
          <h5 class="offcanvas-title adaptive-font-large" name="002"></h5>
          <div class="d-flex justify-content-end">
          <a href="#" class="icon d-flex my-auto" id="pinButton">
            <img src="`+parentString+`lib/img/icons/pin-angle.svg" class="h-100" alt="" id="pinIcon">
          </a>
          <div id="sideBarClose">
          <button type="button" class="btn-close d-flex my-auto" data-bs-dismiss="offcanvas" aria-label="Close" ></button>
          </div>
          </div>
        </div>
        <div class="offcanvas-body">
          <div class="list-group list-group-flush adaptive-font-medium">

            <a href="`+mainFolderString+`products.html" class="list-group-item " name="007" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="006"></div></a>

            <a href="`+mainFolderString+`catalogues.html" class="list-group-item " name="009" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="008"></div></a>

            <a href="`+mainFolderString+`manuals.html" class="list-group-item " name="011" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="010"></div></a>

            <a href="`+mainFolderString+`comparison.html" class="list-group-item " name="014" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="013"></div></a>

            <a href="`+mainFolderString+`applications.html" class="list-group-item " name="016" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="015"></div></a>

            <a href="`+mainFolderString+`competitors.html" class="list-group-item " name="018" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="017"></div></a>

            <a href="`+mainFolderString+`virtualfactory.html" class="list-group-item " name="020" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="019"></div></a>

            <a href="`+mainFolderString+`usefullinks.html" class="list-group-item " name="021" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="021"></div></a>

            <a href="`+mainFolderString+`3dfiles.html" class="list-group-item " name="022" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="022"></div></a>

            <a href="`+mainFolderString+`ilsinfo.html" class="list-group-item " name="023" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="023"></div></a>

            <a href="`+mainFolderString+`datasheets.html" class="list-group-item " name="024" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="024"></div></a>

            <a href="`+mainFolderString+`communication.html" class="list-group-item " name="025" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="025"></div></a>

            <a href="javascript:loadNonRelease('`+mainFolderString+`');" class="list-group-item " name="026" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="026"></div></a>

            <a href="`+mainFolderString+`calibcert.html" class="list-group-item " name="027" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="027"></div></a>

            <a href="`+mainFolderString+`skillup.html" class="list-group-item " name="028" data-bs-toggletooltip="tooltip" data-bs-placement="right" title="#"><div name="028"></div></a>
			
          </div>
        </div>
      </div>`
      document.getElementById("sideBarWrapper").insertAdjacentHTML("afterend",sideBar);
    }

    //Get (or set & get) language
    if (!localStorage.getItem("lang")){
        localStorage.setItem("lang","EN");
        localStorage.setItem("prevLang","EN");
        currentLang="EN";
        prevLang="NL";
    }
    else {
        currentLang=localStorage.getItem("lang");
        if(!!localStorage.getItem("prevLang")){
            prevLang=localStorage.getItem("prevLang");
        }
        else{
            localStorage.setItem("prevLang","NL");
            prevLang="NL";
        }
    }

    //Set language indicator
    if(!!document.getElementById("currentLang")){
        document.getElementById("currentLang").textContent = currentLang;
        document.getElementById(currentLang).setAttribute("hidden","hidden");
        if(!!document.getElementById(prevLang).getAttribute("hidden")){
            document.getElementById(prevLang).removeAttribute("hidden");
        }
    }

    //Get (or set & get) view type
    if (!localStorage.getItem("view")){
        localStorage.setItem("view","Sales View");
        currentView="Sales View";
        prevView="Tech View";
    }
    else {
        currentView=localStorage.getItem("view");
        if(!!localStorage.getItem("prevView")){
            prevView=localStorage.getItem("prevView");
        }
        else{
            localStorage.setItem("prevView","Tech View");
            prevView="Tech View";
        }
    }

    //Set view type indicator and hide/show elements on the main page
    if(!!document.getElementById("currentView")){
        document.getElementById("currentView").dataset.viewtype = currentView;

        document.getElementById(currentView).setAttribute("hidden","hidden");
        if(!!document.getElementById(prevView).getAttribute("hidden")){
            document.getElementById(prevView).removeAttribute("hidden");
        }

        //Hide/show items based on view type
        if(currentView=="Sales View"){ //If view type is Sales View
            document.getElementById("currentView").setAttribute("name","004");
            document.getElementById(prevView).setAttribute("name","005");
            if(!!document.getElementById("manualOrIntro")){ //Show Company Introduction
              changeCardContent="<div class='card text-center'>"
                                  +"<video muted class='cardVidL' onmouseover='dataset.over=true;controls=true' onmouseout='delete dataset.over;controls=false;' poster='../lib/vid/cards/company_introduction.png'>"
                                      +"<source src='../lib/vid/cards/company_introduction.mp4' type='video/mp4'>"
                                  +"</video>"
                                  +"<div class='card-body'>"
                                      +"<h5 class='card-title' name='012'></h5>"
                                  +"</div>"
                               +"</div>";
              document.getElementById("manualOrIntro").innerHTML = changeCardContent;
            }
            if(!!document.getElementById("compOrVF")){ //Show Virtual Factories
              changeCardContent="<div class='card text-center'>"
                                  +"<video autoplay muted loop preload='auto' class='cardVidL'>" //MUTED PROPERTY ALLOWS AUTOPLAY
                                      +"<source src='../lib/vid/cards/virtualfactory_loop.mp4' type='video/mp4'>"
                                  +"</video>"
                                  +"<div class='card-body'>"
                                      +"<h5 class='card-title' name='019'></h5>"
                                  +"</div>"
                                  +"<a href='virtualfactory.html' class='btn mainAction' name='020' data-bs-toggletooltip='tooltip' data-bs-placement='bottom' title='#'></a>"
                               +"</div>";
              document.getElementById("compOrVF").innerHTML = changeCardContent;
            }

        }
        else{ //If view type is Tech View
            document.getElementById("currentView").setAttribute("name","005");
            document.getElementById(prevView).setAttribute("name","004");
            if(!!document.getElementById("manualOrIntro")){ //Show Manuals
              changeCardContent="<div class='card text-center'>"
                                  +"<img src='../lib/img/covers/manual/tm-x5000-manual-cover.svg' class='card-img-top mt-2 cardImgL' alt='...'>"
                                  +"<div class='card-body'>"
                                  +"<h5 class='card-title' name='010'></h5>"
                                  +"</div>"
                                  +"<a href='manuals.html' class='btn mainAction' name='011' data-bs-toggletooltip='tooltip' data-bs-placement='bottom' title='#'></a>"
                                  +"</div>";
              document.getElementById("manualOrIntro").innerHTML = changeCardContent;
            }
            if(!!document.getElementById("compOrVF")){ //Show Competitors
              changeCardContent="<div class='card text-center'>"
                                  +"<img src='../lib/img/cards/competitors.png' class='card-img-top mt-2 cardImgL' alt='...'>"
                                  +"<div class='card-body'>"
                                  +"<h5 class='card-title' name='017'></h5>"
                                  +"</div>"
                                  +"<a href='competitors.html' class='btn mainAction' name='018' data-bs-toggletooltip='tooltip' data-bs-placement='bottom' title='#'></a>"
                                  +"</div>";
              document.getElementById("compOrVF").innerHTML = changeCardContent;
            }
        }
    }

    //Pin/unpin sidebar
    updateSidebarVisibilityCaller();

    //3D Viewer + PPTX Viewer + PDF Viewer + Comparison Viewer + VF Viewer + Edit VF Viewer - Generator
    if(!!document.getElementById("mainBody")){
        var modalContent = `
        <!--Modal 3D-->
        <div class="modal fade" tabindex="-1" role="dialog" id="modal3d">
          <div class="modal-dialog modal-fullscreen">
            <div class="modal-content">
              <div class="modal-body">
                <div class="row h-100">
                  <div class="col-sm h-100">
                    <iframe id="3d-content" width="100%" height="100%" src=""></iframe>
                  </div>
                  <div class="col-sm-auto justify-content-center">
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" onclick="removeClass(document.body,'overflow-hidden');addClass(document.body,'overflow-auto');"></button>
                  </div>
                </div>
              </div>
              <div class="modal-footer">
              </div>
            </div>
          </div>  
        </div>
        <!--Modal PPTX-->
        <div class="modal fade" tabindex="-1" role="dialog" id="modalPpt">
          <div class="modal-dialog modal-fullscreen">
            <div class="modal-content">
              <div class="modal-body">
                <div class="row h-100">
                  <div class="col-sm h-100">
                    <!--Carousel-->
                    <div id="modal-slideshow" class="carousel carousel-dark slide" data-bs-ride="false" data-bs-wrap="false">
                      <ol class="carousel-indicators">
                      </ol>
                      <div class="carousel-inner">
                      </div>
                      <button class="carousel-control-prev" type="button" data-bs-target="#modal-slideshow" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                      </button>
                      <button class="carousel-control-next" type="button" data-bs-target="#modal-slideshow" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                      </button>
                    </div>
                    <!--Carousel END-->
                  </div>
                  <div class="col-sm-auto justify-content-center">
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" onclick="removeClass(document.body,'overflow-hidden');addClass(document.body,'overflow-auto');"></button>
                  </div>
                </div>
              </div>
              <div class="modal-footer">
              </div>
            </div>
          </div>  
        </div>
        <!--Modal PDF-->
        <div class="modal fade overflow-hidden" tabindex="-1" role="dialog" id="modalPdf">
          <div class="modal-dialog modal-fullscreen" style="position:relative; max-height:100%;">
            <div class="modal-content">
              <div class="row h-100">
                <div class="col-sm" style="width:100%;">
                  <iframe id="pdf-content" width="100%" height="100%"></iframe>
                </div>
              </div>
              <button type="button" class="btn-close pdfClose" data-bs-dismiss="modal" aria-label="Close" onclick="removeClass(document.body,'overflow-hidden');addClass(document.body,'overflow-auto');"></button>
            </div>
          </div>
        </div>
        <!--Modal Comparison-->
        <div class="modal fade overflow-hidden" tabindex="-1" role="dialog" id="modalComparison">
          <div class="modal-dialog modal-fullscreen" style="position:relative; max-height:100%;">
            <div class="modal-content">
              <div class="row h-100" style="width:100%;padding-left:0em;padding-right:0em;margin-left:0em;margin-right:0em;">
                <div class="col-sm compareFormat">
                  <iframe id="comparison-content-1" width="100%" height="100%"></iframe>
                </div>
                <div class="col-sm compareFormat">
                  <iframe id="comparison-content-2" width="100%" height="100%"></iframe>
                </div>
              </div>
              <button type="button" class="btn-close pdfClose" data-bs-dismiss="modal" aria-label="Close" onclick="removeClass(document.body,'overflow-hidden');addClass(document.body,'overflow-auto');"></button>
            </div>
          </div>
        </div>
        <!--Modal Virtual Factory-->
        <div class="modal fade overflow-hidden" tabindex="-1" role="dialog" id="modalVF">
            <div class="modal-dialog modal-fullscreen" style="position:relative; max-height:100%;">
                <div class="modal-content">
                    <div class="row h-100">
                        <div class="col-sm" style="width:100%;">
                            <iframe id="VF-content" width="100%" height="100%"></iframe>
                        </div>
                    </div>
                    <button type="button" class="btn-close pdfClose" data-bs-dismiss="modal" aria-label="Close" onclick="removeClass(document.body,'overflow-hidden');addClass(document.body,'overflow-auto');"></button>
                </div>
            </div>
        </div>
        <!--Modal Edit Virtual Factory-->
        <div class="modal fade overflow-hidden" tabindex="-1" role="dialog" id="modalEditVF">
            <div class="modal-dialog" style="position:relative; max-height:50%;">
                <div class="modal-content">
                  <div class="col-12 modal-header text-center align-items-center" style="display:inline">
                    <h5 class="modal-title align-self-center text-center" name="433"></h5>
                  </div>
                  <div class="modal-body">
                    <div class="row align-items-center">
                      <div class="col-3 text-center editVFColumn" name="431"></div>
                      <div class="col-9 editVFColumn">
                        <input class="form-control" id="editVFLocation" type="text" placeholder="x">
                      </div>
                    </div>
                    <div class="row align-items-center">
                      <div class="col-3 editVFColumn text-center" name="432"></div>
                      <div class="col-9 editVFColumn">
                        <input class="form-control" id="editVFName" type="text" placeholder="x">
                      </div>
                    </div>
                    <div class="row">
                      <div class="btn-group" role="group">
                        <button type="button" class="btn btn-secondary" name="428" data-bs-dismiss="modal" aria-label="Close" onclick="deleteVF();removeClass(document.body,'overflow-hidden');addClass(document.body,'overflow-auto');"></button>
                        <button type="button" class="btn btn-secondary" name="429" data-bs-dismiss="modal" aria-label="Close" onclick="removeClass(document.body,'overflow-hidden');addClass(document.body,'overflow-auto');"></button>
                        <button type="button" class="btn btn-primary" name="430" data-bs-dismiss="modal" aria-label="Close" onclick="updateVF();removeClass(document.body,'overflow-hidden');addClass(document.body,'overflow-auto');"></button>
                      </div>
                    </div>
                  </div>
                </div>
            </div>
        </div>`
        document.getElementById("mainBody").insertAdjacentHTML("afterend",modalContent);
    }

    //Initialize file load flag
    localStorage.setItem("loadingFile","false");
    localStorage.setItem("loadAttempt",0);

    //Trigger tooltips
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggletooltip="tooltip"]')
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

    ///// IMPORTANT! /////
    //Parse system text and fill elements up
    lineNumber = 0
    Papa.parse(sourceTextUse,{
        dowload: true,
        header: true,
        delimiter: ",",
        step: function(result){
            textToChange = document.getElementsByName(padWithZero(lineNumber+1, 3))
            if (!!textToChange){
                textToInsert=result.data;
                for (let i = 0; i < textToChange.length; i++) {
                    if (!!textToChange[i].getAttribute('data-bs-toggletooltip')){ //if the text to be inserted is for a tooltip
                        textToChange[i].setAttribute('data-bs-original-title', textToInsert[currentLang]);
                    }
                    else if (!!textToChange[i].getAttribute('placeholder')){ //if there is a placeholder for the text to be inserted
                      if(!!textToChange[i].getAttribute('data-delayed-text-after')){ // and if the inner text needs to be kept before the text to be inserted
                        textToChange[i].setAttribute('placeholder',textToChange[i].getAttribute('placeholder')+textToInsert[currentLang]);
                      }
                      else if(!!textToChange[i].getAttribute('data-delayed-text-before')){ //or the inner text needs to be kept after the text to be inserted
                        textToChange[i].setAttribute('placeholder',textToInsert[currentLang]+textToChange[i].getAttribute('placeholder'));
                      }
                      else{ //otherwise insert in place of placeholder
                        textToChange[i].setAttribute('placeholder',textToInsert[currentLang]);
                      }
                    }
                    else if(!!textToChange[i].getAttribute('data-delayed-text-after')){ //otherwise if the inner text needs to be kept before the text to be inserted
                      textToChange[i].textContent=textToChange[i].textContent + textToInsert[currentLang];
                    }
                    else if(!!textToChange[i].getAttribute('data-delayed-text-before')){ //otherwise if the inner text needs to be kept after the text to be inserted
                      textToChange[i].textContent=textToInsert[currentLang] + textToChange[i].textContent;
                    }
                    else { //in any other cases
                        textToChange[i].textContent = textToInsert[currentLang];
                    }
                }
            }
            lineNumber=lineNumber+1;
        },
    });

    //Animation
    if(!!document.getElementById("mainBody")){
        item = document.getElementById("mainBody")
        item.classList.toggle('fadeIn');
        item.addEventListener('animationend', fadeInEndCallback);
    }

  });
