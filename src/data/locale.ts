/** ISO 3166-1 alpha-2 codes. Names come from the browser so they stay current and need no bundle. */
const COUNTRY_CODES =
  "AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KP KR XK KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW".split(
    " ",
  );

export interface Option {
  value: string;
  label: string;
}

let countryCache: Option[] | null = null;

export const getCountries = (): Option[] => {
  if (countryCache) return countryCache;
  let names: Intl.DisplayNames | null = null;
  try {
    names = new Intl.DisplayNames(["en"], { type: "region" });
  } catch {
    names = null;
  }
  countryCache = COUNTRY_CODES.map((code) => ({ value: code, label: names?.of(code) ?? code })).sort((a, b) =>
    a.label.localeCompare(b.label),
  );
  return countryCache;
};

/** Languages shown in their own name, so a learner can find theirs without reading English. */
export const languages: Option[] = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "hi", label: "हिन्दी" },
  { value: "zh", label: "中文" },
  { value: "ar", label: "العربية" },
  { value: "fr", label: "Français" },
  { value: "pt", label: "Português" },
  { value: "bn", label: "বাংলা" },
  { value: "ru", label: "Русский" },
  { value: "ur", label: "اردو" },
  { value: "id", label: "Bahasa Indonesia" },
  { value: "de", label: "Deutsch" },
  { value: "ja", label: "日本語" },
  { value: "ko", label: "한국어" },
  { value: "tr", label: "Türkçe" },
  { value: "vi", label: "Tiếng Việt" },
  { value: "ta", label: "தமிழ்" },
  { value: "te", label: "తెలుగు" },
  { value: "mr", label: "मराठी" },
  { value: "gu", label: "ગુજરાતી" },
  { value: "pa", label: "ਪੰਜਾਬੀ" },
  { value: "fa", label: "فارسی" },
  { value: "it", label: "Italiano" },
  { value: "pl", label: "Polski" },
  { value: "uk", label: "Українська" },
  { value: "nl", label: "Nederlands" },
  { value: "th", label: "ไทย" },
  { value: "fil", label: "Filipino" },
  { value: "sw", label: "Kiswahili" },
  { value: "ms", label: "Bahasa Melayu" },
  { value: "he", label: "עברית" },
  { value: "el", label: "Ελληνικά" },
  { value: "ro", label: "Română" },
  { value: "other", label: "Another language" },
];

/** Best guess from the browser, so most people only need to confirm. */
export const guessLocale = (): { country: string; language: string } => {
  let country = "";
  let language = "en";
  try {
    const locale = new Intl.Locale(navigator.language);
    if (locale.region && COUNTRY_CODES.includes(locale.region)) country = locale.region;
    if (languages.some((l) => l.value === locale.language)) language = locale.language;
  } catch {
    // Fall back to the defaults above.
  }
  return { country, language };
};
