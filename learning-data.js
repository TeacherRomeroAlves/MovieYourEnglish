(function () {
  const lessons = [
    ["hunger-games-sunrise-on-the-reaping", "hunger-games-sunrise-on-the-reaping", "The Hunger Games: Sunrise on the Reaping", "Elementary", "assets/hunger-games-sunrise-on-the-reaping-poster.webp"],
    ["toy-story-5", "toy-story-5", "Toy Story 5", "Beginner", "assets/toy-story-5-poster.webp"],
    ["disclosure-day", "disclosure-day", "Disclosure Day", "Pre-Intermediate", "assets/disclosure-day-poster.webp"],
    ["spider-man-brand-new-day", "spider-man-brand-new-day", "Spider-Man: Brand New Day", "Elementary", "assets/spider-man-brand-new-day-poster.webp"],
    ["ballad-of-songbirds-and-snakes", "ballad-of-songbirds-and-snakes", "The Hunger Games: The Ballad of Songbirds & Snakes", "Elementary", "assets/ballad-of-songbirds-and-snakes-poster.webp"],
    ["about-time", "about-time", "About Time", "Elementary", "assets/about-time-poster.webp"],
    ["obsession", "obsession", "Obsession", "Elementary", "assets/obsession-poster.webp"],
    ["alien-romulus", "alien-romulus", "Alien: Romulus", "Intermediate+", "assets/alien-romulus-poster.webp"],
    ["barbie", "barbie", "Barbie", "Pre-Intermediate", "assets/barbie-poster.png"],
    ["captain-america-brave-new-world", "captain-america-brave-new-world", "Captain America: Brave New World", "Elementary", "assets/captain-america-brave-new-world-poster.png"],
    ["conclave", "conclave", "Conclave", "Intermediate+", "assets/conclave-poster.webp"],
    ["devil-wears-prada", "devil-wears-prada", "The Devil Wears Prada", "Pre-Intermediate", "assets/devil-wears-prada-poster.webp"],
    ["eternity", "eternity", "Eternity", "Pre-Intermediate", "assets/Eternity-poster.webp"],
    ["f1-the-movie-beginner", "f1-the-movie", "F1: The Movie", "Beginner", "assets/f1-poster.webp"],
    ["f1-the-movie", "f1-the-movie", "F1: The Movie", "Pre-Intermediate", "assets/f1-poster.webp"],
    ["fall-guy-elementary", "fall-guy", "The Fall Guy", "Elementary", "assets/fall-guy-poster.png"],
    ["fall-guy-intermediate-plus", "fall-guy", "The Fall Guy", "Intermediate+", "assets/fall-guy-poster.png"],
    ["forrest-gump", "forrest-gump", "Forrest Gump", "Pre-Intermediate", "assets/forrest-gump-poster.webp"],
    ["freakier-friday", "freakier-friday", "Freakier Friday", "Pre-Intermediate", "assets/freakier-friday-poster.png"],
    ["frankenstein-easier", "frankenstein", "Frankenstein", "Elementary", "assets/frankenstein-poster.webp"],
    ["frankenstein-harder", "frankenstein", "Frankenstein", "Intermediate+", "assets/frankenstein-poster.webp"],
    ["gladiator-2", "gladiator-2", "Gladiator II", "Beginner", "assets/gladiator-2-poster.png"],
    ["harry-potter-philosophers-stone", "harry-potter-philosophers-stone", "Harry Potter and the Philosopher’s Stone", "Pre-Intermediate", "assets/harry-potter-1-poster.webp"],
    ["inside-out-2", "inside-out-2", "Inside Out 2", "Elementary", "assets/inside-out-2-poster.webp"],
    ["kpop-demon-hunters", "kpop-demon-hunters", "KPop Demon Hunters", "Beginner", "assets/kpop-demon-hunters-poster.webp"],
    ["lilo-and-stitch", "lilo-and-stitch", "Lilo & Stitch", "Elementary", "assets/lilo-and-stitch-poster.png"],
    ["materialists", "materialists", "Materialists", "Pre-Intermediate", "assets/materialists-poster.webp"],
    ["my-oxford-year", "my-oxford-year", "My Oxford Year", "Elementary", "assets/my-oxford-year-poster.png"],
    ["moana-2-beginner", "moana-2", "Moana 2", "Beginner", "assets/Moana-2-poster.webp"],
    ["moana-2", "moana-2", "Moana 2", "Elementary", "assets/Moana-2-poster.webp"],
    ["odyssey", "odyssey", "The Odyssey", "Intermediate+", "assets/the-odyssey-poster.webp"],
    ["oppenheimer", "oppenheimer", "Oppenheimer", "Pre-Intermediate", "assets/oppenheimer-poster.png"],
    ["project-hail-mary", "project-hail-mary", "Project Hail Mary", "Intermediate+", "assets/project-hail-mary-poster.png"],
    ["se7en", "se7en", "Se7en", "Intermediate+", "assets/Se7en-poster.png"],
    ["sheep-detectives", "sheep-detectives", "The Sheep Detectives", "Elementary", "assets/sheep-detectives-poster.png"],
    ["superman-beginner", "superman", "Superman", "Beginner", "assets/superman-poster.webp"],
    ["superman-intermediate-plus", "superman", "Superman", "Intermediate+", "assets/superman-poster.webp"],
    ["talk-to-me", "talk-to-me", "Talk to Me", "Elementary", "assets/talk-to-me-poster.png"],
    ["the-batman", "the-batman", "The Batman", "Intermediate+", "assets/batman-poster.webp"],
    ["the-gorge", "the-gorge", "The Gorge", "Elementary", "assets/the-gorge-poster.png"],
    ["the-housemaid", "the-housemaid", "The Housemaid", "Intermediate+", "assets/the-housemaid-poster.webp"],
    ["the-wrong-paris", "the-wrong-paris", "The Wrong Paris", "Pre-Intermediate", "assets/the-wrong-paris-poster.webp"],
    ["zootopia-2", "zootopia-2", "Zootopia 2", "Elementary", "assets/zootopia-2-logo.webp"]
  ].map(([slug, movieSlug, title, level, poster]) => ({ slug, movieSlug, title, level, poster, href: `${slug}/index.html` }));
  const storageKeyOverrides = {
    "moana-2": "mye-moana-2-v2",
    "project-hail-mary": "mye-project-hail-mary-lesson-v1",
    "sheep-detectives": "mye-sheep-detectives-lesson-v2"
  };
  lessons.forEach((lesson) => { lesson.storageKey = storageKeyOverrides[lesson.slug] || `mye-${lesson.slug}-v1`; });
  window.MYE_LEARNING_CATALOG = {
    lessons,
    lesson(slug) { return lessons.find((item) => item.slug === slug); },
    movie(slug) { return lessons.find((item) => item.movieSlug === slug); },
    slugFromHref(href) {
      try { return new URL(href, location.href).pathname.split("/").filter(Boolean).at(-2) || ""; } catch { return ""; }
    }
  };
})();
