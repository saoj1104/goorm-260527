const quotes = [
  {
    id: 1,
    author: "마리 퀴리",
    authorEn: "Marie Curie",
    years: "1867~1934",
    quote: "인생에서 두려워해야 할 것은 아무것도 없다. 단지 이해해야 할 뿐이다.",
    prize: "노벨 물리학상(1903), 노벨 화학상(1911)",
  },
  {
    id: 2,
    author: "알베르트 아인슈타인",
    authorEn: "Albert Einstein",
    years: "1879~1955",
    quote: "상상력은 지식보다 중요하다.",
    prize: "노벨 물리학상(1921)",
  },
  {
    id: 3,
    author: "버트런드 러셀",
    authorEn: "Bertrand Russell",
    years: "1872~1970",
    quote: "행복한 삶의 비결은 사랑받는 것이 아니라 사랑하는 것이다.",
    prize: "노벨 문학상(1950)",
  },
  {
    id: 4,
    author: "어니스트 헤밍웨이",
    authorEn: "Ernest Hemingway",
    years: "1899~1961",
    quote: "세상은 모든 사람을 부수지만, 어떤 이는 그 부서진 자리에서 더욱 강해진다.",
    prize: "노벨 문학상(1954)",
  },
  {
    id: 5,
    author: "마틴 루터 킹 주니어",
    authorEn: "Martin Luther King Jr.",
    years: "1929~1968",
    quote: "어둠은 어둠을 몰아낼 수 없다. 오직 빛만이 할 수 있다.",
    prize: "노벨 평화상(1964)",
  },
  {
    id: 6,
    author: "리처드 파인만",
    authorEn: "Richard Feynman",
    years: "1918~1988",
    quote: "배움의 즐거움과 발견의 흥분을 절대 잃지 마라.",
    prize: "노벨 물리학상(1965)",
  },
  {
    id: 7,
    author: "가브리엘 가르시아 마르케스",
    authorEn: "Gabriel García Márquez",
    years: "1927~2014",
    quote: "인생은 당신이 살아온 것이 아니라, 기억하는 것이며 이야기하기 위해 기억하는 것이다.",
    prize: "노벨 문학상(1982)",
  },
  {
    id: 8,
    author: "넬슨 만델라",
    authorEn: "Nelson Mandela",
    years: "1918~2013",
    quote: "불가능해 보이는 일도, 이루어질 때까지는 언제나 불가능해 보인다.",
    prize: "노벨 평화상(1993)",
  },
  {
    id: 9,
    author: "데스몬드 투투",
    authorEn: "Desmond Tutu",
    years: "1931~2021",
    quote: "중립을 선택하는 순간, 당신은 억압자의 편에 서게 된다.",
    prize: "노벨 평화상(1984)",
  },
  {
    id: 10,
    author: "말랄라 유사프자이",
    authorEn: "Malala Yousafzai",
    years: "1997~",
    quote: "한 아이, 한 교사, 한 권의 책, 한 자루의 펜이 세상을 바꿀 수 있다.",
    prize: "노벨 평화상(2014)",
  },
  {
    id: 11,
    author: "존 스타인벡",
    authorEn: "John Steinbeck",
    years: "1902~1968",
    quote: "사람은 패배하도록 만들어진 존재가 아니다.",
    prize: "노벨 문학상(1962)",
  },
  {
    id: 12,
    author: "토니 모리슨",
    authorEn: "Toni Morrison",
    years: "1931~2019",
    quote: "당신이 읽고 싶은 책이 아직 없다면, 당신이 직접 써야 한다.",
    prize: "노벨 문학상(1993)",
  },
  {
    id: 13,
    author: "헤르만 헤세",
    authorEn: "Hermann Hesse",
    years: "1877~1962",
    quote: "새는 알을 깨고 나온다. 알은 세계다.",
    prize: "노벨 문학상(1946)",
  },
  {
    id: 14,
    author: "로맹 롤랑",
    authorEn: "Romain Rolland",
    years: "1866~1944",
    quote: "영웅이란 세상을 있는 그대로 보고도 여전히 사랑하는 사람이다.",
    prize: "노벨 문학상(1915)",
  },
  {
    id: 15,
    author: "무하마드 유누스",
    authorEn: "Muhammad Yunus",
    years: "1940~",
    quote: "가난은 게으름 때문에 생기는 것이 아니라 기회의 부재 때문에 생긴다.",
    prize: "노벨 평화상(2006)",
  },
  {
    id: 16,
    author: "프리드리히 하이에크",
    authorEn: "Friedrich Hayek",
    years: "1899~1992",
    quote: "경제학의 신기한 점은 사람들이 자신이 정말 모르는 것을 안다고 믿게 만든다는 것이다.",
    prize: "노벨 경제학상(1974)",
  },
  {
    id: 17,
    author: "알렉산드르 솔제니친",
    authorEn: "Aleksandr Solzhenitsyn",
    years: "1918~2008",
    quote: "거짓은 세상을 지배할 수 있지만 영원할 수는 없다.",
    prize: "노벨 문학상(1970)",
  },
  {
    id: 18,
    author: "엘리 위젤",
    authorEn: "Elie Wiesel",
    years: "1928~2016",
    quote: "사랑의 반대는 증오가 아니라 무관심이다.",
    prize: "노벨 평화상(1986)",
  },
  {
    id: 19,
    author: "밥 딜런",
    authorEn: "Bob Dylan",
    years: "1941~",
    quote: "영원히 바쁘게 태어나지 않는다면, 영원히 바쁘게 죽게 될 것이다.",
    prize: "노벨 문학상(2016)",
  },
  {
    id: 20,
    author: "라빈드라나트 타고르",
    authorEn: "Rabindranath Tagore",
    years: "1861~1941",
    quote: "별을 바라보는 사람은 발밑의 진흙에 갇히지 않는다.",
    prize: "노벨 문학상(1913)",
  },
];

const TOTAL_QUOTES = quotes.length;

let currentIndex = 0;

function getNextQuote() {
  currentIndex = (currentIndex + 1) % TOTAL_QUOTES;
  return quotes[currentIndex];
}

function renderQuote(quote) {
  document.getElementById("quote-text").textContent = quote.quote;
  document.getElementById("quote-author").textContent =
    `— ${quote.author} (${quote.years})`;
  document.getElementById("quote-prize").textContent = quote.prize;
  document.getElementById("quote-page").textContent =
    `${quote.id}/${TOTAL_QUOTES}`;

  const card = document.querySelector(".quote-card");
  card.classList.remove("fade-in");
  void card.offsetWidth;
  card.classList.add("fade-in");
}

function showNextQuote() {
  renderQuote(getNextQuote());
}

function getTheme() {
  return document.documentElement.getAttribute("data-theme") || "light";
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("quote-theme", theme);

  const btn = document.getElementById("btn-theme-toggle");
  const isDark = theme === "dark";
  btn.textContent = isDark ? "☀" : "☾";
  btn.setAttribute("aria-label", isDark ? "라이트 테마로 전환" : "다크 테마로 전환");
}

function toggleTheme() {
  setTheme(getTheme() === "dark" ? "light" : "dark");
}

function init() {
  setTheme(getTheme());
  currentIndex = 0;
  renderQuote(quotes[0]);

  document
    .getElementById("btn-new-quote")
    .addEventListener("click", showNextQuote);

  document
    .getElementById("btn-theme-toggle")
    .addEventListener("click", toggleTheme);
}

init();
