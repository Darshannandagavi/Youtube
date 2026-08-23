import { useState } from "react";
import { ArrowLeft, Loader2, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";

function Feedback() {
  const navigate = useNavigate();

  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!feedback.trim()) {
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await API.post("/feedback", {
        message: feedback.trim(),
      });

      setFeedback("");
      setSubmitted(true);
    } catch (err) {
      console.error("Feedback submission error:", err);

      setError(err.response?.data?.message || "Failed to send feedback.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <Button
          variant="ghost"
          className="mb-6 rounded-full"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="mr-2 size-4" />
          Back
        </Button>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h1 className="text-2xl font-semibold">Send feedback</h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Tell us what you think about YouTube or report something that could
            be improved.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-xl border border-border bg-muted/50 p-5">
              <h2 className="font-semibold">Thanks for your feedback</h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Your feedback has been submitted successfully.
              </p>

              <div className="mt-5 flex gap-3">
                <Button
                  className="rounded-full"
                  onClick={() => setSubmitted(false)}
                >
                  Send another
                </Button>

                <Button
                  variant="outline"
                  className="rounded-full"
                  onClick={() => navigate(-1)}
                >
                  Done
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <Textarea
                value={feedback}
                onChange={(event) => setFeedback(event.target.value)}
                placeholder="Share your feedback..."
                className="min-h-40 resize-none"
                disabled={submitting}
              />

              {error && <p className="text-sm text-destructive">{error}</p>}

              <Button
                type="submit"
                disabled={!feedback.trim() || submitting}
                className="rounded-full"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 size-4" />
                    Send feedback
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

export default Feedback;
