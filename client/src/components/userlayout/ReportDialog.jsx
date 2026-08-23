import { CheckCircle2, Flag, Loader2, X } from "lucide-react";

import { useState } from "react";

import API from "../../axiosConfig";

import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";

const REPORT_REASONS = [
  {
    value: "sexual_content",
    label: "Sexual content",
  },
  {
    value: "violent_or_repulsive",
    label: "Violent or repulsive content",
  },
  {
    value: "hateful_or_abusive",
    label: "Hateful or abusive content",
  },
  {
    value: "harmful_or_dangerous",
    label: "Harmful or dangerous acts",
  },
  {
    value: "spam_or_misleading",
    label: "Spam or misleading",
  },
  {
    value: "copyright",
    label: "Copyright",
  },
  {
    value: "other",
    label: "Other",
  },
];

function ReportDialog({ open, onClose, targetType, targetId, targetTitle }) {
  const [reason, setReason] = useState("");

  const [description, setDescription] = useState("");

  const [submitting, setSubmitting] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  const [error, setError] = useState("");

  if (!open) {
    return null;
  }

  const handleClose = () => {
    if (submitting) {
      return;
    }

    setReason("");
    setDescription("");
    setError("");
    setSubmitted(false);

    onClose();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!reason) {
      setError("Please select a reason.");

      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await API.post("/reports", {
        targetType,
        targetId,
        reason,
        description: description.trim(),
      });

      setSubmitted(true);
    } catch (err) {
      console.error("Report submission error:", err);

      setError(err.response?.data?.message || "Failed to submit report.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-background shadow-2xl">
        {/* HEADER */}

        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <Flag className="size-5" />

            <h2 className="font-semibold">Report</h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={submitting}
            className="rounded-full p-2 hover:bg-muted"
          >
            <X className="size-5" />
          </button>
        </div>

        {submitted ? (
          <div className="px-6 py-10 text-center">
            <CheckCircle2 className="mx-auto size-12 text-green-500" />

            <h3 className="mt-4 text-lg font-semibold">Report submitted</h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Thanks for helping keep the community safe.
            </p>

            <Button className="mt-6 rounded-full" onClick={handleClose}>
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 p-6">
            {targetTitle && (
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Reporting
                </p>

                <p className="mt-1 line-clamp-2 text-sm font-medium">
                  {targetTitle}
                </p>
              </div>
            )}

            <div>
              <p className="mb-3 text-sm font-medium">
                Why are you reporting this?
              </p>

              <div className="space-y-1">
                {REPORT_REASONS.map((item) => (
                  <label
                    key={item.value}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-3 hover:bg-muted"
                  >
                    <input
                      type="radio"
                      name="report-reason"
                      value={item.value}
                      checked={reason === item.value}
                      onChange={() => setReason(item.value)}
                      className="size-4"
                    />

                    <span className="text-sm">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium">
                Additional details
                <span className="ml-1 font-normal text-muted-foreground">
                  (optional)
                </span>
              </p>

              <Textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={1000}
                placeholder="Tell us more..."
                className="min-h-24 resize-none"
              />

              <p className="mt-1 text-right text-xs text-muted-foreground">
                {description.length}/1000
              </p>
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                className="rounded-full"
                onClick={handleClose}
                disabled={submitting}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                className="rounded-full"
                disabled={!reason || submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Reporting...
                  </>
                ) : (
                  "Report"
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default ReportDialog;
