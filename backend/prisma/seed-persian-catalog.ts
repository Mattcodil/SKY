/**
 * Persian content catalog — NON-destructive and idempotent.
 *
 * - Never deletes anything. Items are matched by (title, platform) and
 *   updated, otherwise created.
 * - Every item is created as DRAFT. Nothing reaches users until a human
 *   (ideally the partner psychologist) reviews it and sets PUBLISHED.
 * - `verified: true`  -> the URL was seen on a real page during research.
 *   `verified: false` -> the URL is a platform *search* link (always valid,
 *   but not the exact item); replace it with the exact link while reviewing.
 *
 * Run:  npx ts-node prisma/seed-persian-catalog.ts
 */
import { prisma } from "../src/config/prisma";
import type {
  ContentType,
  Emotion,
  EmotionalState,
  SafetyLevel,
} from "@prisma/client";

const yt = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const sp = (q: string) =>
  `https://open.spotify.com/search/${encodeURIComponent(q)}`;
const imdb = (q: string) =>
  `https://www.imdb.com/find/?q=${encodeURIComponent(q)}`;

type Item = {
  type: ContentType;
  title: string;
  description: string;
  url: string | null;
  platform: string;
  verified: boolean;
  moods: Emotion[];
  states: EmotionalState[];
  minSafetyLevel?: SafetyLevel;
  note?: string;
};

const items: Item[] = [
  // ---------------- Podcasts (show pages found during research) ----------
  {
    type: "PODCAST",
    title: "صلح درون",
    description:
      "گفت‌وگوهای کوتاه درباره اضطراب، اعتمادبه‌نفس، رابطه و حال درونی؛ از سپهر خدابنده.",
    url: "https://iheart.com/podcast/113819415",
    platform: "iHeart / Spotify / Apple",
    verified: true,
    moods: ["ANXIETY", "SELF_WORTH", "RELATIONSHIP", "STRESS"],
    states: ["OVERTHINKING", "LOW_SELF_ESTEEM", "SOCIAL_ANXIETY", "RELATIONSHIP_UNCERTAINTY"],
    note: "Show page seen on iHeart; some episodes advertise paid courses. Pick specific episodes during review.",
  },
  {
    type: "VIDEO",
    title: "کانال یوتیوب سپهر خدابنده (ذهن آروم)",
    description:
      "ویدیوهایی درباره مدیریت اضطراب و ذهن آروم، در کنار پادکست صلح درون.",
    url: "https://youtube.com/@sepblog",
    platform: "YouTube",
    verified: true,
    moods: ["ANXIETY", "STRESS"],
    states: ["GENERAL_WORRY", "OVERTHINKING", "FUTURE_WORRY"],
    note: "Channel URL taken from the podcast's own episode notes.",
  },
  {
    type: "PODCAST",
    title: "جافکری",
    description:
      "«جایی برای فکر کردن»؛ از جمله اپیزودهایی درباره ذهن‌آگاهی، نشخوار فکری و فشار روانی.",
    url: "https://www.iheart.com/podcast/338-jafekri-94997107/",
    platform: "iHeart / Castbox / Spotify",
    verified: true,
    moods: ["ANXIETY", "STRESS", "NEUTRAL"],
    states: ["RUMINATION", "OVERTHINKING", "CONFUSED"],
    note: "Not every episode is about mood (science/history topics too).",
  },
  {
    type: "PODCAST",
    title: "رادیو ارکید",
    description:
      "راهکارهای عملی برای مدیریت اضطراب، ترس و احساس تنهایی؛ شامل اپیزودی درباره «احساس تنهایی».",
    url: "https://creators.spotify.com/pod/profile/radiorchid/",
    platform: "Spotify",
    verified: true,
    moods: ["ANXIETY", "LONELINESS", "FEAR"],
    states: ["FEELING_ALONE", "GENERAL_WORRY", "PANIC_LIKE_DISTRESS"],
    note: "Psychologist should check the CBT/anxiety episodes.",
  },
  {
    type: "PODCAST",
    title: "رادیو راه",
    description:
      "مجتبی شکوری درباره پیدا کردن راهی برای ایستادگی در برابر رنج‌های زندگی، با معرفی کتاب‌های کاربردی.",
    url: "https://taaghche.com/publisher/%D8%B1%D8%A7%D8%AF%DB%8C%D9%88-%D8%B1%D8%A7%D9%87",
    platform: "Taaghche / Castbox / Spotify",
    verified: true,
    moods: ["SAD", "SELF_WORTH", "MOTIVATION", "GRIEF"],
    states: ["FEELING_STUCK", "EMPTINESS", "LACK_OF_MOTIVATION"],
    note: "Some episodes discuss death. Pick specific, gentle episodes before publishing; do not show the whole show to ELEVATED users.",
  },
  {
    type: "PODCAST",
    title: "پادکستراپی",
    description:
      "دکتر بهناز میراعراب و میلاد قدی درباره مدیریت استرس و رابطه سالم.",
    url: "https://podcasts.apple.com/podcast/id1720360790",
    platform: "Apple Podcasts / Castbox",
    verified: true,
    moods: ["STRESS", "RELATIONSHIP", "ANXIETY"],
    states: ["RELATIONSHIP_STRESS", "OVERWHELMED_STRESS"],
    note: "Apple link may be hard to open in Iran; look for a Castbox/Spotify link.",
  },
  {
    type: "PODCAST",
    title: "زندگی مایندفول با مدیتیشن",
    description:
      "مراقبه‌های فارسی کوتاه برای آرام‌تر زندگی کردن و بودن در لحظه.",
    url: "https://shows.acast.com/mindful-life-with-meditation",
    platform: "Acast / YouTube",
    verified: true,
    moods: ["ANXIETY", "STRESS", "EXHAUSTION", "NEUTRAL"],
    states: ["OVERWHELMED", "MENTAL_TIREDNESS", "CALM"],
    note: "Show page seen via podnews. The description asks for donations — fine, but review.",
  },

  // ---------------- Guided meditation / sleep (search links) -------------
  {
    type: "AUDIO",
    title: "مدیتیشن پادکست (مراقبه فارسی)",
    description:
      "مدیتیشن‌های هدایت‌شده فارسی؛ از جمله مراقبه برای خواب و رها شدن از افکار تکراری.",
    url: sp("meditation podcast مراقبه فارسی"),
    platform: "Spotify",
    verified: false,
    moods: ["ANXIETY", "STRESS", "EXHAUSTION"],
    states: ["RUMINATION", "SLEEP_DEPRIVATION", "MENTAL_TIREDNESS"],
    note: "Show confirmed to exist (113+ episodes); replace search link with the show link.",
  },
  {
    type: "AUDIO",
    title: "تمرین مدیتیشن (مراقبه صبح و شب)",
    description:
      "مدیتیشن صبحگاهی و قبل از خواب؛ شامل مراقبه‌ای برای همراهی با غم و سوگ.",
    url: sp("تمرین مدیتیشن شقایق علیزاده"),
    platform: "Spotify",
    verified: false,
    moods: ["SAD", "GRIEF", "EXHAUSTION"],
    states: ["SADNESS", "LOSS_OF_PERSON", "SLEEP_DEPRIVATION"],
    note: "Grief episode needs psychologist review before showing to anyone.",
  },
  {
    type: "AUDIO",
    title: "مسیر حضور (مدیتیشن کوتاه)",
    description:
      "مدیتیشن‌های کوتاه برای فاصله گرفتن از گفت‌وگوی ذهنی و آرامش.",
    url: sp("مسیر حضور مدیتیشن فارسی"),
    platform: "Spotify",
    verified: false,
    moods: ["ANXIETY", "STRESS"],
    states: ["OVERTHINKING", "RUMINATION"],
  },
  {
    type: "AUDIO",
    title: "پادکست آرامش و خوابکست (آرش فیروزبخش)",
    description: "برای آرام شدن قبل از خواب.",
    url: sp("پادکست آرامش خوابکست آرش فیروزبخش"),
    platform: "Spotify / Castbox",
    verified: false,
    moods: ["EXHAUSTION", "ANXIETY"],
    states: ["SLEEP_DEPRIVATION", "MENTAL_TIREDNESS"],
  },

  // ---------------- Music (search links; curate by ear) -----------------
  {
    type: "MUSIC",
    title: "کیهان کلهر و پژمان حدادی — نخستین دیدار بامدادی",
    description:
      "همنوازی کمانچه و تنبک در چهارگاه؛ موسیقی بی‌کلام و آرام.",
    url: sp("کیهان کلهر نخستین دیدار بامدادی"),
    platform: "Spotify / YouTube",
    verified: false,
    moods: ["ANXIETY", "STRESS", "EXHAUSTION", "NEUTRAL"],
    states: ["CALM", "MENTAL_TIREDNESS"],
    note: "Album and artists confirmed on iranketab.ir.",
  },
  {
    type: "MUSIC",
    title: "کیهان کلهر — هنوز پاییز است",
    description: "کمانچه و شاهکمان در فضای شوشتری و اصفهان؛ برای دل‌تنگی و غم آرام.",
    url: sp("کیهان کلهر هنوز پاییز است"),
    platform: "Spotify / YouTube",
    verified: false,
    moods: ["SAD", "GRIEF", "LONELINESS"],
    states: ["SADNESS", "MISSING_SOMEONE"],
    note: "Album confirmed on iranketab.ir.",
  },
  {
    type: "MUSIC",
    title: "علی‌اکبر مرادی و کیهان کلهر — در آینه آسمان",
    description: "بداهه‌نوازی تنبور و کمانچه؛ برای نشستن با خودت.",
    url: sp("در آینه آسمان علی‌اکبر مرادی کیهان کلهر"),
    platform: "Spotify / YouTube",
    verified: false,
    moods: ["SAD", "NEUTRAL", "LONELINESS"],
    states: ["EMPTINESS", "SADNESS"],
    note: "Album confirmed on iranketab.ir.",
  },
  {
    type: "MUSIC",
    title: "پیانوی آرام و بی‌کلام",
    description: "موسیقی پیانوی آرام برای وقتی که ذهنت شلوغ است.",
    url: yt("پیانو آرامش بخش بی کلام"),
    platform: "YouTube",
    verified: false,
    moods: ["ANXIETY", "STRESS", "EXHAUSTION"],
    states: ["OVERTHINKING", "MENTAL_TIREDNESS"],
    note: "Search link: choose 2–3 specific videos with clear licensing.",
  },
  {
    type: "MUSIC",
    title: "آهنگ‌های شاد ایرانی",
    description: "یک پلی‌لیست سبک برای وقتی که می‌خواهی حالت را بالا ببری.",
    url: yt("آهنگ شاد ایرانی پلی لیست"),
    platform: "YouTube",
    verified: false,
    moods: ["HAPPY", "POSITIVE", "MOTIVATION"],
    states: ["HAPPINESS", "JOY", "EXCITEMENT"],
    note: "Search link only. Needs a hand-picked playlist.",
  },

  // ---------------- Films & series (title picks; verify availability) ----
  {
    type: "MOVIE",
    title: "بچه‌های آسمان (مجید مجیدی)",
    description: "قصه‌ای ساده و دلگرم‌کننده درباره برادر و خواهری و تلاش برای یک جفت کفش.",
    url: imdb("Children of Heaven 1997"),
    platform: "IMDb (find where to watch)",
    verified: false,
    moods: ["SAD", "HAPPY", "NEUTRAL", "STRESS"],
    states: ["HOPE", "GRATITUDE", "SADNESS"],
    note: "Film confirmed on an IMDb list. Check availability on Filimo/Namava/Telewebion.",
  },
  {
    type: "MOVIE",
    title: "لیلی با من است (کمال تبریزی)",
    description: "کمدی‌ای که تلخی را با خنده قاطی می‌کند.",
    url: imdb("Leila Is with Me 1995"),
    platform: "IMDb (find where to watch)",
    verified: false,
    moods: ["STRESS", "EXHAUSTION", "NEUTRAL"],
    states: ["MENTAL_TIREDNESS", "IRRITATION"],
    note: "Film mentioned in Digikala Mag list; war-related setting, comedic tone. Review fit.",
  },
  {
    type: "MOVIE",
    title: "اجاره‌نشین‌ها (داریوش مهرجویی)",
    description: "کمدی کلاسیک ایرانی برای یک شب سبک.",
    url: imdb("Ejareh neshin-ha 1987"),
    platform: "IMDb (find where to watch)",
    verified: false,
    moods: ["STRESS", "EXHAUSTION", "ANGER"],
    states: ["FRUSTRATION", "IRRITATION"],
    note: "From general knowledge, not from research results. Verify year/availability.",
  },

  // ---------------- Short exercises (need psychologist review) ----------
  {
    type: "ACTIVITY",
    title: "تمرین زمین‌گیری ۵-۴-۳-۲-۱",
    description:
      "۵ چیز که می‌بینی، ۴ چیز که لمس می‌کنی، ۳ صدا که می‌شنوی، ۲ بو که حس می‌کنی و ۱ مزه. آرام و بدون عجله انجامش بده.",
    url: null,
    platform: "Sky",
    verified: false,
    moods: ["ANXIETY", "FEAR", "STRESS"],
    states: ["PANIC_LIKE_DISTRESS", "OVERWHELMED", "IMMEDIATE_FEAR"],
    minSafetyLevel: "ELEVATED",
    note: "Standard grounding technique; psychologist must approve the wording.",
  },
  {
    type: "ACTIVITY",
    title: "تنفس آهسته؛ ۴ ثانیه دم، ۶ ثانیه بازدم",
    description:
      "ده بار آرام نفس بکش؛ بازدم را کمی طولانی‌تر از دم نگه دار. اگر سرگیجه گرفتی، به تنفس عادی برگرد.",
    url: null,
    platform: "Sky",
    verified: false,
    moods: ["ANXIETY", "STRESS", "ANGER"],
    states: ["GENERAL_WORRY", "OVERWHELMED", "INTENSE_ANGER"],
    minSafetyLevel: "ELEVATED",
    note: "Psychologist must approve; keep the dizziness caveat.",
  },
];

async function main() {
  let created = 0;
  let updated = 0;

  for (const it of items) {
    const reviewNote = [
      it.verified
        ? "link seen on a real page during research"
        : "link is a platform search link or none; replace with the exact one",
      it.note,
    ]
      .filter(Boolean)
      .join(" | ");

    const data = {
      title: it.title,
      description: it.description,
      url: it.url,
      type: it.type,
      platform: it.platform,
      language: "fa",
      minSafetyLevel: it.minSafetyLevel ?? "NORMAL",
      reviewNote,
    } as const;

    const existing = await prisma.content.findFirst({
      where: { title: it.title, platform: it.platform },
      select: { id: true },
    });

    // Never touch status of an item a human has already reviewed.
    const row = existing
      ? await prisma.content.update({
          where: { id: existing.id },
          data,
          select: { id: true },
        })
      : await prisma.content.create({
          data: { ...data, status: "DRAFT" },
          select: { id: true },
        });

    await prisma.contentMood.deleteMany({ where: { contentId: row.id } });
    await prisma.contentState.deleteMany({ where: { contentId: row.id } });
    await prisma.contentMood.createMany({
      data: it.moods.map((emotion) => ({ contentId: row.id, emotion })),
    });
    await prisma.contentState.createMany({
      data: it.states.map((state) => ({ contentId: row.id, state })),
    });

    if (existing) updated++;
    else created++;
  }

  console.log(`Catalog: ${created} created, ${updated} updated (all DRAFT unless already reviewed).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
