import {
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Search,
  Shield,
} from "lucide-react";

import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { Button } from "../ui/button";
import { Input } from "../ui/input";

const FAQS = [
  {
    question: "How do I upload a video?",
    answer:
      "Open Create from the top-right corner and select Upload video. Add your video, title, description, thumbnail and category, then publish it.",
  },
  {
    question: "How do I upload a Short?",
    answer:
      "Open Create and choose the Short upload option. Select your vertical video and complete the upload details.",
  },
  {
    question: "How do I subscribe to a channel?",
    answer:
      "Open a channel or watch one of its videos and click the Subscribe button.",
  },
  {
    question: "Where can I see my subscriptions?",
    answer:
      "Your subscribed channels appear in the Subscriptions section of the left sidebar.",
  },
  {
    question: "How do I change my channel banner?",
    answer:
      "Open your channel page and hover over the banner. If it is your channel, the Change banner option will appear.",
  },
  {
    question: "Where can I find my liked videos?",
    answer: "Open the You section in the left sidebar and select Liked videos.",
  },
  {
    question: "How do I save a video for later?",
    answer:
      "Open the three-dot menu on a video and choose Save to Watch later.",
  },
  {
    question: "How do I report a problem?",
    answer:
      "Use Send feedback from the account menu or report the relevant content from its available options.",
  },
];

function Help() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState(null);

  const filteredFaqs = FAQS.filter((faq) => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return true;
    }

    return (
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query)
    );
  });

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background text-foreground">
      <div className="mx-auto w-full max-w-4xl px-4 py-10 md:px-8">
        {/* HEADER */}

        <div className="text-center">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-muted">
            <HelpCircle className="size-8" />
          </div>

          <h1 className="text-3xl font-bold">Help</h1>

          <p className="mt-2 text-muted-foreground">
            Find answers and learn how to use YouTube.
          </p>
        </div>

        {/* SEARCH */}

        <div className="mx-auto mt-8 flex max-w-2xl items-center rounded-full border border-border px-4">
          <Search className="size-5 shrink-0 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search help"
            className="border-0 shadow-none focus-visible:ring-0"
          />
        </div>

        {/* FAQ */}

        <section className="mt-10">
          <h2 className="mb-4 text-xl font-semibold">
            Frequently asked questions
          </h2>

          <div className="overflow-hidden rounded-xl border border-border">
            {filteredFaqs.length === 0 ? (
              <div className="p-8 text-center">
                <Search className="mx-auto mb-3 size-8 text-muted-foreground" />

                <p className="font-medium">No results found</p>

                <p className="mt-1 text-sm text-muted-foreground">
                  Try a different search.
                </p>
              </div>
            ) : (
              filteredFaqs.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    key={faq.question}
                    className="border-b border-border last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-muted"
                    >
                      <span className="font-medium">{faq.question}</span>

                      {isOpen ? (
                        <ChevronDown className="size-5 shrink-0" />
                      ) : (
                        <ChevronRight className="size-5 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 text-sm leading-6 text-muted-foreground">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* QUICK LINKS */}

        <section className="mt-10">
          <h2 className="mb-4 text-xl font-semibold">Quick links</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => navigate("/upload")}
              className="rounded-xl border border-border p-5 text-left hover:bg-muted"
            >
              <h3 className="font-semibold">Upload videos</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Upload videos and Shorts to your channel.
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigate("/settings")}
              className="rounded-xl border border-border p-5 text-left hover:bg-muted"
            >
              <h3 className="font-semibold">Account settings</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Manage your account and preferences.
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigate("/subscriptions")}
              className="rounded-xl border border-border p-5 text-left hover:bg-muted"
            >
              <h3 className="font-semibold">Subscriptions</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Manage the channels you subscribe to.
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigate("/feedback")}
              className="rounded-xl border border-border p-5 text-left hover:bg-muted"
            >
              <h3 className="font-semibold">Send feedback</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Tell us about a problem or suggest an improvement.
              </p>
            </button>
          </div>
        </section>

        {/* SAFETY */}

        <section className="mt-10 rounded-xl border border-border p-5">
          <div className="flex gap-4">
            <Shield className="size-6 shrink-0" />

            <div>
              <h2 className="font-semibold">Safety and privacy</h2>

              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Keep your account secure and use the available reporting tools
                when you encounter inappropriate content.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-10 text-center">
          <Button
            variant="outline"
            className="rounded-full"
            onClick={() => navigate("/home")}
          >
            Back to YouTube
          </Button>
        </div>
      </div>
    </main>
  );
}

export default Help;
