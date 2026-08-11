import { useState } from "react";
import { PageTransition, FadeIn } from "@/components/PageTransition";
import { MapPin, Calendar, Clock, Users, ChevronDown, X, ExternalLink, Phone, Mail, ArrowRight, Bell, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ── Data ──────────────────────────────────────────────────────────────────────

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada",
  "New Hampshire","New Jersey","New Mexico","New York","North Carolina",
  "North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island",
  "South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont",
  "Virginia","Washington","West Virginia","Wisconsin","Wyoming",
];

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  type: "Workshop" | "Networking" | "Panel" | "Info Session" | "Webinar";
  spots: number;
  spotsLeft: number;
  description: string;
  host: string;
  address: string;
  tags: string[];
}

interface Chapter {
  name: string;
  state: string;
  city: string;
  description: string;
  founded: string;
  members: number;
  email: string;
  phone: string;
  events: Event[];
}

const CHAPTERS: Record<string, Chapter> = {
  "Maryland": {
    name: "FFF Maryland Chapter",
    state: "Maryland",
    city: "Maryland",
    description: "The Maryland chapter connects aspiring women entrepreneurs and youth across the state with the tools, community, and mentorship they need to build lasting financial futures.",
    founded: "2024",
    members: 0,
    email: "financialfuturesfoundation217@gmail.com",
    phone: "",
    events: [],
  },
  "New Jersey": {
    name: "FFF New Jersey Chapter",
    state: "New Jersey",
    city: "New Jersey",
    description: "The New Jersey chapter is building a community of women entrepreneurs and financially empowered youth across the Garden State. Stay tuned for upcoming events and opportunities.",
    founded: "2024",
    members: 0,
    email: "financialfuturesfoundation217@gmail.com",
    phone: "",
    events: [],
  },
  "Florida": {
    name: "FFF Florida Chapter",
    state: "Florida",
    city: "Florida",
    description: "The Florida chapter connects women entrepreneurs and financially empowered youth across the Sunshine State. Stay tuned for upcoming events and opportunities near you.",
    founded: "2024",
    members: 0,
    email: "financialfuturesfoundation217@gmail.com",
    phone: "",
    events: [],
  },
};

const TYPE_COLORS: Record<string, string> = {
  Workshop:     "bg-navy text-white",
  Networking:   "bg-magenta text-white",
  Panel:        "bg-gold text-white",
  "Info Session": "bg-muted text-navy border border-navy/20",
  Webinar:      "bg-cream text-navy border border-navy/20",
};

// ── Sub-components ────────────────────────────────────────────────────────────

function EventDetailModal({ event, onClose }: { event: Event; onClose: () => void }) {
  const spotsPercent = Math.round(((event.spots - event.spotsLeft) / event.spots) * 100);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal */}
      <motion.div
        className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.92, y: 24, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.94, y: 16, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
      >
        {/* Header */}
        <div className="bg-magenta text-white rounded-t-3xl p-7 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 ${TYPE_COLORS[event.type]}`}>
            {event.type}
          </span>
          <h2 className="text-2xl font-serif font-bold leading-tight pr-8">{event.title}</h2>
          <p className="text-white/80 text-sm mt-2 font-medium">{event.host}</p>
        </div>

        {/* Body */}
        <div className="p-7 space-y-6">
          {/* Quick facts */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-cream rounded-xl p-4">
              <div className="flex items-center gap-2 text-magenta mb-1">
                <Calendar className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wide">Date</span>
              </div>
              <p className="text-navy font-bold text-sm">{event.date}</p>
            </div>
            <div className="bg-cream rounded-xl p-4">
              <div className="flex items-center gap-2 text-magenta mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wide">Time</span>
              </div>
              <p className="text-navy font-bold text-sm">{event.time}</p>
            </div>
          </div>

          {/* Location */}
          <div className="bg-cream rounded-xl p-4">
            <div className="flex items-center gap-2 text-magenta mb-1">
              <MapPin className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wide">Location</span>
            </div>
            <p className="text-navy font-bold text-sm">{event.location}</p>
            <p className="text-navy/60 text-xs mt-0.5">{event.address}</p>
          </div>

          {/* Capacity */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-navy/70">
                <Users className="w-4 h-4" />
                <span className="text-sm font-medium">Spots remaining</span>
              </div>
              <span className={`text-sm font-bold ${event.spotsLeft <= 15 ? "text-magenta" : "text-navy"}`}>
                {event.spotsLeft} of {event.spots} left
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-magenta rounded-full transition-all"
                style={{ width: `${spotsPercent}%` }}
              />
            </div>
            {event.spotsLeft <= 15 && (
              <p className="text-magenta text-xs font-bold mt-1">Almost full — register soon!</p>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="font-serif font-bold text-navy text-lg mb-2">About This Event</h3>
            <p className="text-navy/70 leading-relaxed text-sm">{event.description}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {event.tags.map((tag) => (
              <span key={tag} className="text-xs bg-muted text-navy font-semibold px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <a
            href="https://forms.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-magenta text-white font-bold py-4 rounded-2xl hover:bg-magenta/90 transition-colors text-sm uppercase tracking-wider"
          >
            Register for This Event <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function EventCard({ event, onClick }: { event: Event; onClick: () => void }) {
  const isAlmostFull = event.spotsLeft <= 15;
  return (
    <motion.button
      onClick={onClick}
      className="w-full text-left bg-white rounded-2xl border border-navy/10 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 overflow-hidden group"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
    >
      {/* Color bar */}
      <div className="h-1.5 bg-magenta w-full" />
      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-4">
          <span className={`shrink-0 text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${TYPE_COLORS[event.type]}`}>
            {event.type}
          </span>
          {isAlmostFull && (
            <span className="shrink-0 text-xs font-bold text-magenta bg-magenta/10 px-2.5 py-1 rounded-full">
              Almost Full
            </span>
          )}
        </div>
        <h3 className="font-serif font-bold text-navy text-lg leading-snug mb-3 group-hover:text-magenta transition-colors">
          {event.title}
        </h3>
        <div className="space-y-1.5 text-sm text-navy/60">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-magenta shrink-0" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-magenta shrink-0" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-magenta shrink-0" />
            <span>{event.location}</span>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-navy/8 flex items-center justify-between">
          <span className="text-xs text-navy/50 font-medium">
            {event.spotsLeft} spots left
          </span>
          <span className="text-xs font-bold text-magenta flex items-center gap-1 group-hover:gap-2 transition-all">
            View Details <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function Events() {
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  function handleNotify(e: React.FormEvent) {
    e.preventDefault();
    if (!notifyEmail) return;
    const subject = encodeURIComponent(`Event Notification Request — ${selectedState}`);
    const body = encodeURIComponent(`Hi FFF Team,\n\nPlease add me to the notification list for upcoming events in the ${selectedState} chapter.\n\nMy email: ${notifyEmail}\n\nThank you!`);
    window.open(`mailto:financialfuturesfoundation217@gmail.com?subject=${subject}&body=${body}`);
    setNotifySubmitted(true);
  }

  const chapter = selectedState ? CHAPTERS[selectedState] : null;
  const hasChapter = !!chapter;

  return (
    <PageTransition className="flex flex-col flex-1">
      {/* Hero */}
      <section className="relative bg-magenta text-white pt-32 pb-16 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-20 w-72 h-72 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 right-10 w-96 h-96 rounded-full bg-navy blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/25 mb-6 text-sm font-bold tracking-widest uppercase">
              <MapPin className="w-4 h-4" /> Find Events Near You
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-5xl md:text-6xl font-serif font-extrabold text-navy mb-4">
              Upcoming Events
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-white/85 text-xl max-w-2xl mx-auto leading-relaxed">
              Select your state to discover your nearest FFF chapter and see what's happening in your community.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* State Selector */}
      <section className="bg-cream py-12 border-b border-navy/10">
        <div className="container mx-auto px-6 max-w-2xl">
          <FadeIn>
            <label className="block text-navy font-bold text-sm uppercase tracking-widest mb-3">
              Select Your State
            </label>
            <div className="relative">
              <button
                onClick={() => setIsSelectOpen(!isSelectOpen)}
                className="w-full flex items-center justify-between bg-white border-2 border-navy/20 rounded-2xl px-5 py-4 text-left font-semibold text-navy hover:border-magenta transition-colors focus:outline-none focus:border-magenta shadow-sm"
              >
                <span className={selectedState ? "text-navy" : "text-navy/40"}>
                  {selectedState || "Choose a state…"}
                </span>
                <ChevronDown className={`w-5 h-5 text-magenta transition-transform ${isSelectOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {isSelectOpen && (
                  <motion.div
                    className="absolute z-20 mt-2 w-full bg-white border border-navy/10 rounded-2xl shadow-xl overflow-hidden"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="max-h-64 overflow-y-auto py-2">
                      {US_STATES.map((state) => (
                        <button
                          key={state}
                          onClick={() => {
                            setSelectedState(state);
                            setIsSelectOpen(false);
                            setNotifyEmail("");
                            setNotifySubmitted(false);
                          }}
                          className={`w-full text-left px-5 py-2.5 text-sm font-medium transition-colors hover:bg-cream hover:text-magenta
                            ${selectedState === state ? "bg-magenta/10 text-magenta font-bold" : "text-navy"}
                            ${CHAPTERS[state] ? "font-semibold" : ""}
                          `}
                        >
                          {state}
                          {CHAPTERS[state] && (
                            <span className="ml-2 text-xs font-bold text-magenta bg-magenta/10 px-2 py-0.5 rounded-full">
                              Chapter
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Results */}
      <section className="flex-1 py-16 bg-cream">
        <div className="container mx-auto px-6">

          {/* No state selected */}
          {!selectedState && (
            <FadeIn>
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-magenta/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MapPin className="w-9 h-9 text-magenta" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-navy mb-3">Pick your state above</h2>
                <p className="text-navy/55 max-w-sm mx-auto">
                  We'll show you your nearest chapter and all upcoming events in your area.
                </p>
              </div>
            </FadeIn>
          )}

          {/* State with no chapter yet */}
          {selectedState && !hasChapter && (
            <FadeIn>
              <div className="text-center py-20 max-w-md mx-auto">
                <div className="w-20 h-20 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-9 h-9 text-navy/40" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-navy mb-3">
                  No chapter in {selectedState} yet
                </h2>
                <p className="text-navy/60 mb-8 leading-relaxed">
                  Interested in starting a chapter in {selectedState}? We'd love to hear from you!
                </p>
                <a
                  href="mailto:financialfuturesfoundation217@gmail.com"
                  className="inline-flex items-center gap-2 bg-magenta text-white font-bold px-7 py-3.5 rounded-2xl hover:bg-magenta/90 transition-colors"
                >
                  <Mail className="w-4 h-4" /> financialfuturesfoundation217@gmail.com
                </a>
              </div>
            </FadeIn>
          )}

          {/* Chapter found */}
          {hasChapter && chapter && (
            <div className="space-y-12 max-w-4xl mx-auto">

              {/* Chapter card */}
              <FadeIn>
                <div className="bg-navy text-white rounded-3xl p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-magenta/15 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
                  <div className="relative z-10">
                    <div className="flex items-start gap-4 mb-5">
                      <div className="w-12 h-12 bg-magenta rounded-xl flex items-center justify-center shrink-0">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-serif font-bold">{chapter.name}</h2>
                        <p className="text-white/60 text-sm">{chapter.city === chapter.state ? chapter.state : `${chapter.city}, ${chapter.state}`}</p>
                      </div>
                    </div>
                    <p className="text-white/80 leading-relaxed mb-6">{chapter.description}</p>
                    <div className="flex flex-wrap gap-6 text-sm">
                      <div className="flex items-center gap-2 text-white/70">
                        <Mail className="w-4 h-4 text-magenta" />
                        <a href={`mailto:${chapter.email}`} className="hover:text-white transition-colors">{chapter.email}</a>
                      </div>
                      {chapter.phone && (
                        <div className="flex items-center gap-2 text-white/70">
                          <Phone className="w-4 h-4 text-magenta" />
                          <span>{chapter.phone}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Events list */}
              <div>
                <FadeIn>
                  <div className="flex items-baseline justify-between mb-8">
                    <h3 className="text-3xl font-serif font-bold text-navy">
                      Upcoming Events
                      <span className="ml-3 text-base font-sans font-semibold text-magenta">
                        {chapter.events.length} {chapter.events.length === 1 ? "event" : "events"}
                      </span>
                    </h3>
                  </div>
                </FadeIn>
                {chapter.events.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-navy/10 p-10 max-w-lg mx-auto text-center">
                    <div className="w-16 h-16 bg-magenta/10 rounded-full flex items-center justify-center mx-auto mb-5">
                      <Bell className="w-7 h-7 text-magenta" />
                    </div>
                    <h4 className="text-xl font-serif font-bold text-navy mb-2">No events right now</h4>
                    <p className="text-navy/60 text-sm mb-7 leading-relaxed">
                      We're working on events for the {selectedState} chapter. Enter your email below and we'll let you know as soon as something is scheduled.
                    </p>

                    {notifySubmitted ? (
                      <div className="flex items-center justify-center gap-2 text-magenta font-bold">
                        <CheckCircle className="w-5 h-5" />
                        You're on the list — we'll be in touch!
                      </div>
                    ) : (
                      <form onSubmit={handleNotify} className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="email"
                          required
                          placeholder="your@email.com"
                          value={notifyEmail}
                          onChange={e => setNotifyEmail(e.target.value)}
                          className="flex-1 border-2 border-navy/20 rounded-xl px-4 py-3 text-sm text-navy placeholder:text-navy/35 focus:outline-none focus:border-magenta transition-colors"
                        />
                        <button
                          type="submit"
                          className="bg-magenta text-white font-bold px-6 py-3 rounded-xl hover:bg-magenta/90 transition-colors text-sm whitespace-nowrap flex items-center gap-2 justify-center"
                        >
                          <Bell className="w-4 h-4" /> Notify Me
                        </button>
                      </form>
                    )}
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {chapter.events.map((event, i) => (
                      <FadeIn key={event.id} delay={i * 0.07}>
                        <EventCard event={event} onClick={() => setSelectedEvent(event)} />
                      </FadeIn>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Event detail modal */}
      <AnimatePresence>
        {selectedEvent && (
          <EventDetailModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
