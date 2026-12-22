import React from "react";
import { View, Text, Pressable, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  State,
  Pond,
  Kind,
  activeCycle,
  today,
  reportDue,
  feedWeightKg,
} from "./domain";
import { translate } from "./i18n";
import { resolveCloudFile } from "./cloud";
export const photoPrefix = "pond-cover-";
export function coverLabel(lang: State["language"]) {
  return lang === "te"
    ? "ఈ ఫోటోను చెరువుకు పెట్టండి"
    : lang === "hi"
      ? "यह फ़ोटो तालाब पर दिखाएँ"
      : "Use this photo on the pond card";
}
function PondPhoto({ uri }: { uri: string }) {
  const [src, setSrc] = React.useState("");
  React.useEffect(() => {
    let live = true;
    resolveCloudFile(uri)
      .then((url) => {
        if (live) setSrc(url);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [uri]);
  return src ? (
    <Image
      source={{ uri: src }}
      style={{ width: 68, height: 68, borderRadius: 16 }}
      onError={() => setSrc("")}
    />
  ) : null;
}
function FeedSack() {
  return (
    <View
      accessible={false}
      style={{ width: 38, height: 36, alignItems: "center" }}
    >
      <View
        style={{
          width: 17,
          height: 7,
          backgroundColor: "#ffda8a",
          borderBottomLeftRadius: 8,
          borderBottomRightRadius: 8,
        }}
      />
      <View style={{ width: 13, height: 2, backgroundColor: "#bd7827" }} />
      <View
        style={{
          width: 28,
          height: 25,
          borderRadius: 8,
          borderTopLeftRadius: 13,
          borderTopRightRadius: 13,
          backgroundColor: "#ffda8a",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ionicons name="fish" size={18} color="#194839" />
      </View>
      {[0, 1, 2].map((i) => (
        <View
          key={i}
          style={{
            position: "absolute",
            bottom: i === 1 ? 4 : 0,
            right: i * 5,
            width: 4,
            height: 4,
            borderRadius: 2,
            backgroundColor: "#fff3c4",
          }}
        />
      ))}
    </View>
  );
}
const copy = {
  en: {
    short: "Add feed",
    more: "More",
    total: "Feed today",
    medicine: "Medicine",
    observe: "Observation",
    missing: "No feed entry",
    title: "Your day at the farm",
    intro: "Choose a pond. Record what you did.",
    ponds: "Your ponds",
    recorded: "entries recorded today",
    none: "No entries today yet",
    feed: "Feed recorded today",
    noFeed: "No feed entry today",
    quick: "Record feeding",
    water: "Water test",
    open: "Open pond",
    setup: "Set up this pond",
    attention: "Lab report needs attention",
    ready: "Start with your first pond",
    workerEmpty: "Your admin will assign your ponds here.",
    ownerEmpty: "Add a pond to begin recording daily work.",
    all: "View all ponds",
    activity: "Today’s activity",
    times: "feed entries",
    date: "Today",
    report: "Lab report",
  },
  te: {
    short: "మేత నమోదు",
    more: "మరిన్ని",
    total: "ఈ రోజు మేత",
    medicine: "మందు",
    observe: "గమనిక",
    missing: "మేత నమోదు లేనివి",
    title: "ఈ రోజు ఫారంలో",
    intro: "చెరువు ఎంచుకోండి. చేసిన పని నమోదు చేయండి.",
    ponds: "మీ చెరువులు",
    recorded: "ఈ రోజు నమోదైన పనులు",
    none: "ఈ రోజు ఇంకా నమోదు చేయలేదు",
    feed: "ఈ రోజు మేత నమోదు అయింది",
    noFeed: "ఈ రోజు మేత నమోదు లేదు",
    quick: "మేత నమోదు",
    water: "నీటి పరీక్ష",
    open: "చెరువు వివరాలు",
    setup: "చెరువు ఏర్పాటు చేయండి",
    attention: "ల్యాబ్ రిపోర్టు గడువు వచ్చింది",
    ready: "మొదటి చెరువుతో ప్రారంభించండి",
    workerEmpty: "అడ్మిన్ కేటాయించిన చెరువులు ఇక్కడ కనిపిస్తాయి.",
    ownerEmpty: "రోజువారీ పనులు నమోదు చేయడానికి చెరువు జోడించండి.",
    all: "అన్ని చెరువులు చూడండి",
    activity: "ఈ రోజు పనులు",
    times: "మేత నమోదులు",
    date: "ఈ రోజు",
    report: "ల్యాబ్ రిపోర్టు",
  },
  hi: {
    short: "चारा जोड़ें",
    more: "और",
    total: "आज का चारा",
    medicine: "दवा",
    observe: "निरीक्षण",
    missing: "चारा दर्ज नहीं",
    title: "फ़ार्म पर आपका दिन",
    intro: "तालाब चुनें। अपना काम दर्ज करें।",
    ponds: "आपके तालाब",
    recorded: "आज दर्ज किए गए काम",
    none: "आज अभी कोई रिकॉर्ड नहीं",
    feed: "आज चारा दर्ज किया",
    noFeed: "आज चारे का रिकॉर्ड नहीं",
    quick: "चारा दर्ज करें",
    water: "पानी की जाँच",
    open: "तालाब खोलें",
    setup: "तालाब तैयार करें",
    attention: "लैब रिपोर्ट की जाँच करें",
    ready: "पहले तालाब से शुरू करें",
    workerEmpty: "एडमिन के सौंपे तालाब यहाँ दिखेंगे।",
    ownerEmpty: "रोज़ का काम दर्ज करने के लिए तालाब जोड़ें।",
    all: "सभी तालाब देखें",
    activity: "आज का काम",
    times: "चारे की प्रविष्टियाँ",
    date: "आज",
    report: "लैब रिपोर्ट",
  },
};
export function TodayScreen({
  state,
  admin,
  open,
  record,
  addPond,

  reportLabel,
}: {
  state: State;
  admin: boolean;
  open: (id: string) => void;
  record: (id: string, kind: Kind) => void;
  addPond: () => void;

  reportLabel: (p: Pond) => string;
}) {
  const lang = state.language || "en",
    w = copy[lang],
    day = today(),
    entries = state.entries.filter((e) => e.date === day);
  const locale = lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-IN";
  const date = new Date(`${day}T12:00:00`).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    weekday: "long",
  });
  const [expanded, setExpanded] = React.useState<string | null>(null);
  const total = entries
    .filter((e) => e.kind === "feed")
    .reduce((sum, e) => sum + feedWeightKg(e), 0);
  const [missingOnly, setMissingOnly] = React.useState(false);
  const fed = new Set(
    entries.filter((e) => e.kind === "feed").map((e) => e.pondId),
  );
  const missing = state.ponds.filter(
    (p) => activeCycle(state, p.id) && !fed.has(p.id),
  );
  const filtered = missingOnly && missing.length > 0;
  return (
    <View style={s.page}>
      <View style={s.hero}>
        <View style={s.row}>
          <Ionicons name="sunny-outline" size={22} color="#a45c16" />
          <Text style={s.eyebrow}>{date}</Text>
        </View>
      </View>
      {admin && state.ponds.length > 0 && (
        <View style={s.summary}>
          <Ionicons name="fish-outline" size={26} color="#205e45" />
          <Text style={[s.label, s.grow]}>{w.total}</Text>
          <Text style={s.farm}>
            {total.toLocaleString(locale)} {translate(lang, "kg")}
          </Text>
        </View>
      )}
      {!state.ponds.length ? (
        <View style={s.card}>
          <Ionicons name="water-outline" size={44} color="#205e45" />
          <Text style={s.name}>{admin ? w.ready : w.ponds}</Text>
          <Text style={s.body}>{admin ? w.ownerEmpty : w.workerEmpty}</Text>
          {admin && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={translate(lang, "addPond")}
              style={s.primary}
              onPress={addPond}
            >
              <Text style={s.white}>{translate(lang, "addPond")}</Text>
            </Pressable>
          )}
        </View>
      ) : (
        <>
          {state.ponds.length > 1 && (
            <View style={[s.row, { flexWrap: "wrap" }]}>
              {([false, true] as const).map((flag) => (
                <Pressable
                  key={String(flag)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: filtered === flag }}
                  disabled={flag && !missing.length}
                  onPress={() => setMissingOnly(flag)}
                  style={[s.chip, filtered === flag && s.active]}
                >
                  <Text
                    style={[s.label, filtered === flag && { color: "white" }]}
                  >
                    {flag ? w.missing : w.ponds} ·{" "}
                    {flag ? missing.length : state.ponds.length}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
          {(filtered ? missing : state.ponds).map((p) => {
            const cycle = activeCycle(state, p.id),
              feed = entries.filter(
                (e) => e.pondId === p.id && e.kind === "feed",
              ),
              due = reportDue(state, p, day),
              attention =
                due?.overdueDays !== null &&
                due?.overdueDays !== undefined &&
                due.overdueDays >= 0;
            const bags = feed
              .filter((e) => e.unit === "bag")
              .reduce((n, e) => n + (e.quantity || 0), 0);
            const photo = state.entries
              .filter((e) => e.pondId === p.id && e.kind === "observation")
              .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
              .flatMap((e) => e.attachments)
              .find(
                (a) =>
                  a.name.startsWith(photoPrefix + a.id + "-") &&
                  a.mime.startsWith("image/"),
              );
            return (
              <View key={p.id} style={s.card}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${p.name}, ${p.location}`}
                  onPress={() => open(p.id)}
                  style={s.pondLink}
                >
                  {photo && <PondPhoto key={photo.uri} uri={photo.uri} />}
                  <View style={s.grow}>
                    <Text style={s.name}>{p.name}</Text>
                    <View style={s.row}>
                      <Ionicons
                        name="location-outline"
                        size={17}
                        color="#52665b"
                      />
                      <Text style={s.small}>{p.location}</Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={24} color="#205e45" />
                </Pressable>
                {cycle ? (
                  <>
                    <View style={s.row}>
                      <Ionicons
                        name={feed.length ? "checkmark-circle" : "time-outline"}
                        size={20}
                        color={feed.length ? "#205e45" : "#945209"}
                      />
                      <Text
                        style={[
                          s.small,
                          {
                            color: feed.length ? "#205e45" : "#884704",
                            fontWeight: "600",
                          },
                        ]}
                      >
                        {feed.length
                          ? `${w.feed} · ${bags && feed.every((e) => e.unit === "bag") ? bags.toLocaleString(locale) + " " + translate(lang, "bag") + " · " : ""}${feed.reduce((sum, e) => sum + feedWeightKg(e), 0).toLocaleString(locale)} ${translate(lang, "kg")}${feed.length > 1 ? ` · ${feed.length} ${w.times}` : ""}`
                          : w.noFeed}
                      </Text>
                    </View>
                    <View style={[s.row, { alignItems: "stretch" }]}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`${w.quick} · ${p.name}`}
                        onPress={() => record(p.id, "feed")}
                        style={({ pressed }) => [
                          s.primary,
                          s.feedButton,
                          pressed && s.pressed,
                        ]}
                      >
                        <FeedSack />
                        <Text style={s.white}>{w.short}</Text>
                      </Pressable>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`${w.more} · ${p.name}`}
                        accessibilityState={{ expanded: expanded === p.id }}
                        onPress={() =>
                          setExpanded(expanded === p.id ? null : p.id)
                        }
                        style={[s.secondary, s.moreButton]}
                      >
                        <Ionicons
                          name={
                            expanded === p.id
                              ? "chevron-up"
                              : "ellipsis-horizontal"
                          }
                          size={22}
                          color="#205e45"
                        />
                        <Text style={s.label}>{w.more}</Text>
                      </Pressable>
                    </View>
                    {expanded === p.id &&
                      (
                        [
                          [
                            ["water", w.water, "water", "#e1f2fe", "#09598c"],
                            [
                              "treatment",
                              w.medicine,
                              "medkit",
                              "#ffecd9",
                              "#8e430d",
                            ],
                          ],
                          [
                            [
                              "observation",
                              w.observe,
                              "eye",
                              "#f0eafb",
                              "#583e86",
                            ],
                            [
                              "growth",
                              translate(lang, "growth"),
                              "fish",
                              "#e2f4ec",
                              "#185940",
                            ],
                          ],
                        ] as const
                      ).map((row) => (
                        <View
                          key={row[0][0]}
                          style={[s.row, { alignItems: "stretch" }]}
                        >
                          {row.map(
                            ([kind, label, icon, backgroundColor, color]) => (
                              <Pressable
                                key={kind}
                                accessibilityRole="button"
                                accessibilityLabel={`${label} · ${p.name}`}
                                onPress={() => record(p.id, kind)}
                                style={({ pressed }) => [
                                  s.tile,
                                  { backgroundColor },
                                  pressed && s.pressed,
                                ]}
                              >
                                <Ionicons name={icon} size={30} color={color} />
                                <Text
                                  style={[
                                    s.label,
                                    { color, textAlign: "center" },
                                  ]}
                                >
                                  {label}
                                </Text>
                              </Pressable>
                            ),
                          )}
                        </View>
                      ))}
                    {attention && (
                      <Pressable
                        accessibilityRole="button"
                        onPress={() => record(p.id, "water")}
                        style={[s.report, s.attention]}
                      >
                        <Ionicons
                          name={attention ? "time-outline" : "document-outline"}
                          size={18}
                          color={attention ? "#864414" : "#52665b"}
                        />
                        <Text style={s.small}>
                          {attention
                            ? `${w.attention}\n${reportLabel(p)}`
                            : reportLabel(p)}
                        </Text>
                      </Pressable>
                    )}
                  </>
                ) : (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${w.setup} · ${p.name}`}
                    onPress={() => open(p.id)}
                    style={s.secondary}
                  >
                    <Text style={s.label}>{admin ? w.setup : w.open}</Text>
                    <Ionicons name="arrow-forward" size={22} color="#205e45" />
                  </Pressable>
                )}
              </View>
            );
          })}
        </>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  feedButton: { flex: 1.65, padding: 8, gap: 6 },
  moreButton: { flex: 1, padding: 6, gap: 5 },
  tile: {
    flex: 1,
    minHeight: 92,
    padding: 8,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  page: { gap: 12 },
  chip: {
    minHeight: 48,
    padding: 10,
    borderRadius: 14,
    backgroundColor: "#e1ecdf",
    justifyContent: "center",
  },
  active: { backgroundColor: "#205e45" },
  quick: { flexGrow: 1, flexBasis: 125, minHeight: 60, gap: 6, padding: 8 },
  hero: { gap: 10, paddingVertical: 8 },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  grow: { flex: 1 },
  eyebrow: { fontSize: 15, color: "#755027", flexShrink: 1 },
  title: { fontSize: 30, lineHeight: 42, fontWeight: "700", color: "#18372c" },
  farm: { fontSize: 19, color: "#205e45", fontWeight: "600" },
  body: { fontSize: 17, lineHeight: 27, color: "#52665b" },
  summary: {
    padding: 16,
    borderRadius: 18,
    backgroundColor: "#e7efe3",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  label: {
    fontSize: 17,
    lineHeight: 26,
    fontWeight: "600",
    color: "#205e45",
    flexShrink: 1,
  },
  small: { fontSize: 15, lineHeight: 24, color: "#52665b", flexShrink: 1 },
  section: { fontSize: 21, fontWeight: "700", color: "#18372c" },
  card: {
    backgroundColor: "white",
    borderRadius: 24,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: "#dce5da",
  },
  pondLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 60,
  },
  name: { fontSize: 23, lineHeight: 33, fontWeight: "700", color: "#18372c" },
  primary: {
    backgroundColor: "#205e45",
    borderRadius: 16,
    minHeight: 64,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  white: {
    fontSize: 19,
    lineHeight: 28,
    color: "white",
    fontWeight: "600",
    flexShrink: 1,
  },
  secondary: {
    minHeight: 56,
    padding: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    borderRadius: 16,
    backgroundColor: "#f1f5ee",
  },
  pressed: { opacity: 0.8 },
  report: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    paddingTop: 4,
  },
  attention: { backgroundColor: "#fff3df", padding: 12, borderRadius: 12 },
});

export const feedingDetails = (language: State["language"], admin = true) =>
  !admin
    ? language === "te"
      ? "తేదీ, గమనిక"
      : language === "hi"
        ? "तारीख और नोट"
        : "More details · date, notes"
    : language === "te"
      ? "మరిన్ని వివరాలు · తేదీ, ఖర్చు, గమనిక"
      : language === "hi"
        ? "अधिक विवरण · तारीख, खर्च, नोट"
        : "More details · date, cost, notes";
