import type { PortfolioContent } from "./types";
import { profile } from "./profile";

export default {
  title: `${profile.name} — CV i portfolio`,
  description:
    "Valeriia Iakovleva: Data Maintenance Specialist, absolwentka informatyki. Doświadczenie zawodowe, automatyzacja procesów i projekty w toku.",
  languageNavigation: "Wybierz język",
  introductionLabel: "CV i portfolio",
  location: "Warszawa, Polska",
  headline: "Łączę potrzeby biznesu z technologią.",
  introduction:
    "Jestem absolwentką informatyki i Data Maintenance Specialist z praktycznym doświadczeniem w analizie biznesowej, usprawnianiu procesów i tworzeniu rozwiązań cyfrowych. Przekładam potrzeby interesariuszy na praktyczne procesy oraz wspieram ich wdrażanie, testowanie i użytkowanie.",
  githubLabel: "Profil na GitHubie",
  focusTitle: "Kierunek rozwoju",
  focus:
    "Koncentruję się na analizie biznesowej i inżynierii rozwiązań cyfrowych. Rozwijam umiejętności formalnego dokumentowania wymagań i projektów, a architektura rozwiązań jest moim długoterminowym celem edukacyjnym.",
  about: [
    "Stosuję techniki pozyskiwania wymagań, takie jak obserwacja pracy (job shadowing) i zbieranie informacji zwrotnej od interesariuszy. Mam praktyczne doświadczenie w analizie procesów AS-IS i TO-BE, ocenie wpływu zmian i ewaluacji rozwiązań.",
    "Znam podejścia predykcyjne (Waterfall) i adaptacyjne (Agile), a praktyczne doświadczenie zdobywam w rozwoju iteracyjnym i przyrostowym. Rozwijam umiejętności formalnego dokumentowania wymagań i modelowania procesów.",
  ],
  professionalDevelopment:
    "W listopadzie 2026 roku dołączyłam do Toastmasters International, aby rozwijać umiejętności wystąpień publicznych, opowiadania historii i komunikacji.",
  nav: {
    experience: "Doświadczenie",
    projects: "Projekty",
    about: "O mnie",
    contact: "Kontakt",
  },
  ui: {
    skip: "Przejdź do treści",
    explore: "Zobacz moje projekty",
    readCV: "Poznaj doświadczenie",
    print: "Drukuj / zapisz jako PDF",
    present: "obecnie",
    current: "Obecne stanowisko",
    experienceIntro:
      "Stanowiska i obowiązki, które ukształtowały moje podejście do rozwiązywania problemów.",
    experienceTitle: "Doświadczenie zawodowe",
    educationTitle: "Wykształcenie",
    skillsTitle: "Narzędzia i mocne strony",
    languagesTitle: "Języki",
    aboutTitle: "Kilka słów o mnie",
    projectsTitle: "Wybrane projekty",
    projectsIntro:
      "Praktyczne projekty: problem, mój wkład i aktualny rezultat.",
    completed: "Wdrożony",
    inProgress: "W toku",
    completedGroup: "Zrealizowane projekty",
    inProgressGroup: "Projekty w toku",
    details: "Poznaj projekt",
    problem: "Problem",
    contribution: "Mój wkład",
    outcome: "Rezultat / następny krok",
    scope: "Zakres",
    viewSource: "Zobacz kod",
    viewLive: "Zobacz stronę",
    viewPR: "Scalony pull request",
    duration: "Staż",
    contactTitle: "Porozmawiajmy.",
    contactText: "O moim doświadczeniu, projektach i rozwiązaniach cyfrowych.",
    footer: "Osobiste CV i portfolio",
    statusNote: "",
    ongoingWebsite: "Opublikowana podstawa · rozwijam CV i portfolio",
  },
  experience: {
    epam: {
      summary:
        "Staż w rozwoju backendu, skoncentrowany na migracji aplikacji z .NET Framework do .NET Core.",
      bullets: [
        "Uczestniczyłam w przepisywaniu istniejącej aplikacji w ramach migracji z .NET Framework do .NET Core.",
        "Pracowałam na podstawie zgłoszeń w Jira/Asana, ze szczególnym naciskiem na wymagania techniczne.",
      ],
      note: "Przybliżony początek: wrzesień 2021. Staż zakończył się 22 lutego 2022.",
    },
    dentons: {
      summary:
        "Operacje na danych biznesowych i praktyczne rozwiązania cyfrowe dla międzynarodowej kancelarii: analiza problemów, automatyzacja i wsparcie użytkowników.",
      note: "Awansowałam na stanowisko Specialist; podany okres zatrudnienia obejmuje również poprzednią rolę Junior.",
      bullets: [
        "Analizuję niespójności danych biznesowych i problemy operacyjne, współpracując z interesariuszami regionalnymi i globalnymi w poszukiwaniu praktycznych rozwiązań.",
        "Zaprojektowałam i wdrożyłam proces codziennego raportowania i obsługi Master File z wykorzystaniem Power Automate, Power BI, raportów stronicowanych i Excela, z uwzględnieniem wyjątków.",
        "Wspieram wdrożenie 3E poprzez dokumentację procesów, instrukcje i praktyczne narzędzia, w tym kalkulator rabatów.",
        "Tworzę rejestry i przepływy do obsługi przypomnień, szkolę współpracowników i stażystów oraz wspieram wdrażanie usprawnionych procesów.",
      ],
    },
    pontera: {
      summary:
        "Operacje na danych finansowych dla klientów działających na rynku amerykańskim.",
      bullets: [
        "Weryfikowałam wrażliwe dane finansowe i realizowałam zadania zgodnie z terminami raportowymi oraz wymaganiami jakościowymi.",
        "Analizowałam błędy i porządkowałam niekompletne lub niespójne rekordy w starszych bazach danych.",
        "Tworzyłam skrypty do przetwarzania danych i współpracowałam z Finance Operations oraz Customer Support przy usprawnianiu procesów.",
      ],
    },
    worknest: {
      summary:
        "Utrzymanie danych i koordynacja zadań w międzynarodowym zespole zdalnym.",
      bullets: [
        "Przetwarzałam i sprawdzałam dane operacyjne w Excelu, Google Sheets i systemach wewnętrznych.",
        "Korzystałam z narzędzi do zarządzania zadaniami i dokumentacją, porządkując codzienną pracę i aktualizacje projektów.",
        "Zbierałam informacje do raportów operacyjnych, dbając o jakość w procesach opartych na KPI.",
      ],
    },
  },
  education: {
    degree: "Studia pierwszego stopnia na kierunku informatyka",
    track: "Ścieżka: sztuczna inteligencja",
    topics:
      "Projektowanie baz danych, SQL, programowanie, aplikacje internetowe, analiza danych, algorytmy i systemy inteligentne.",
  },
  skills: {
    automation: {
      title: "Automatyzacja i raportowanie",
      description:
        "Przepływy pracy, raporty, narzędzia arkuszowe i uporządkowane rejestry operacyjne.",
    },
    data: {
      title: "Dane i programowanie",
      description:
        "Przetwarzanie danych, skrypty w Pythonie i R, podstawy SQL oraz automatyzacja arkuszy z użyciem TypeScript, Office Scripts, VBA i Power Query.",
    },
    collaboration: {
      title: "Analiza biznesowa i usprawnianie procesów",
      description: "Pozyskiwanie wymagań, współpraca z interesariuszami, analiza AS-IS / TO-BE, planowanie pilotażu, ocena wpływu zmian i ewaluacja rozwiązań. Rozwijam umiejętności formalnej dokumentacji BA.",
    },
  },
  spokenLanguages: {
    en: {
      name: "Angielski",
      level: "Swobodna komunikacja zawodowa · B2+",
    },
    pl: {
      name: "Polski",
      level: "B2 w teście poziomującym · komunikacja w pracy",
    },
    uk: {
      name: "Ukraiński",
      level: "Ojczysty",
    },
    ru: {
      name: "Rosyjski",
      level: "Ojczysty",
    },
  },
  projects: {
    "daily-report": {
      title: "Transformacja procesów operacyjnych i zarządzanie pracą",
      context: "Projekt zawodowy · Dentons",
      summary: "Zintegrowane rozwiązanie operacyjne w Excelu, łączące automatyczne raportowanie, uporządkowane utrzymanie danych, przydzielanie pracy inspirowane Jira i analitykę zespołu.",
      problem: "Zespół potrzebował usprawnić wyszukiwanie informacji, jakość danych, cykliczny podział pracy i monitorowanie wyników, zachowując Excel jako interfejs operacyjny.",
      contribution: [
        "Pozyskiwałam wymagania poprzez obserwację pracy, job shadowing i informacje zwrotne od interesariuszy; przeanalizowałam i przedstawiłam zespołowi procesy AS-IS i TO-BE.",
        "Zaprojektowałam i wdrożyłam przepływ danych raportowych z Elite 3E przez Power BI, raporty stronicowane i Power Automate do rozwiązania w Excelu.",
        "Przeprojektowałam sposób utrzymywania danych związanych z klientami i obsługi wyjątków; stworzyłam przydzielanie zadań inspirowane Jira, śledzenie statusów i dashboard statystyk zespołu w ramach dostępnych narzędzi.",
        "Uzgodniłam z kierownictwem dwutygodniowy pilotaż, oszacowałam przejściowy wpływ szkoleń i testów na produktywność oraz uwzględniałam uwagi użytkowników i zgłoszenia problemów w kolejnych iteracjach.",
        "Przedstawiłam kierownictwu wyniki oceny i informacje zwrotne zespołu, koncentrując się na błędach operacyjnych, czasie wyszukiwania informacji i cyklicznym podziale pracy.",
      ],
      outcome: "Rozwiązanie wdrożono w zespole. Ocena wskazała mniej błędów oraz krótszy czas wyszukiwania informacji i podziału pracy. Nie podaję liczbowych miar poprawy.",
      limitation: "Ogólny opis projektu zawodowego. Zrzuty ekranu pracodawcy, dane wewnętrzne, kod i poufne reguły biznesowe nie są publikowane. Nie deklaruję formalnego odbioru ani liczbowego porównania z poziomem wyjściowym.",
    },
    "follow-up": {
      title: "Automatyzacja przypomnień e-mail",
      context: "Projekt zawodowy · Dentons",
      summary:
        "Rozwijany proces przypomnień: zaprojektowana macierz decyzji oraz trwające prace nad ekstrakcją danych do logów i wizualizacją aktualnego statusu.",
      problem:
        "Proces powinien ułatwiać śledzenie oczekującej korespondencji, zapobiegając błędnym, powielonym lub niezamierzonym wiadomościom do kluczowych interesariuszy.",
      contribution: [
        "Zaprojektowałam macierz decyzji dotyczących dalszego kontaktu.",
        "Projektuję listę danych do ekstrakcji na potrzeby logowania i wizualizacji aktualnego statusu.",
        "Kończę przepływ Power Automate i analizuję problem wyszukiwania użytkowników po imieniu i nazwisku.",
        "Określiłam poprawne ustalanie odbiorców i zapobieganie niezamierzonym lub powielonym wiadomościom jako wymagania przed wdrożeniem.",
      ],
      outcome:
        "Projekt w toku. Obecne prace obejmują ekstrakcję i logowanie danych, wizualizację statusu, ukończenie przepływu oraz niezawodne wyszukiwanie odbiorców.",
      limitation:
        "Nie przedstawiam projektu jako gotowego do automatycznej wysyłki produkcyjnej. Walidacja odbiorców i ochrona przed niezamierzonymi wiadomościami wymagają sprawdzenia przed wdrożeniem.",
    },
    portfolio: {
      title: "To CV i portfolio",
      context: "Projekt osobisty",
      summary:
        "Wielojęzyczna strona z moim doświadczeniem i projektami, budowana krok po kroku w Astro i TypeScript.",
      problem:
        "Chciałam stworzyć osobistą stronę CV, którą łatwo utrzymać w języku angielskim, polskim i ukraińskim.",
      contribution: [
        "Wybrałam technologie, kierunek wizualny, strukturę treści i podejście do trzech wersji językowych.",
        "Rozwijam stronę ze wsparciem Codex, wykorzystując wspólne szablony, typowane treści i zwykły CSS.",
        "Opublikowałam wprowadzenie przez GitHub Actions i GitHub Pages; teraz rozbudowuję CV i opisy projektów.",
      ],
      outcome:
        "Wielojęzyczne wprowadzenie jest opublikowane. Ta wersja dodaje doświadczenie i opisy projektów do przeglądu.",
      limitation:
        "Projekt w toku. Kod i treści powstają ze wsparciem AI i są weryfikowane w trakcie rozwoju strony.",
    },
  },
} satisfies PortfolioContent;
