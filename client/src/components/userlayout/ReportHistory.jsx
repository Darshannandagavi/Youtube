import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Flag,
  Loader2,
  XCircle,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";

function formatDate(date) {
  if (!date) return "";

  return new Date(date).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getStatusIcon(status) {
  switch (status) {
    case "resolved":
      return <CheckCircle2 className="size-5 text-green-500" />;

    case "rejected":
      return <XCircle className="size-5 text-red-500" />;

    case "reviewing":
      return <AlertCircle className="size-5 text-yellow-500" />;

    default:
      return <Clock3 className="size-5 text-muted-foreground" />;
  }
}

function getStatusLabel(status) {
  switch (status) {
    case "resolved":
      return "Resolved";

    case "rejected":
      return "Rejected";

    case "reviewing":
      return "Under review";

    default:
      return "Pending";
  }
}

function getReasonLabel(reason) {
  switch (reason) {
    case "sexual_content":
      return "Sexual content";

    case "violent_or_repulsive":
      return "Violent or repulsive content";

    case "hateful_or_abusive":
      return "Hateful or abusive content";

    case "harmful_or_dangerous":
      return "Harmful or dangerous acts";

    case "spam_or_misleading":
      return "Spam or misleading";

    case "copyright":
      return "Copyright";

    case "other":
      return "Other";

    default:
      return reason || "Content report";
  }
}

function getTargetTypeLabel(targetType) {
  switch (targetType) {
    case "video":
      return "Video";

    case "short":
      return "Short";

    case "channel":
      return "Channel";

    default:
      return "Content";
  }
}

function ReportHistory() {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAppAuth();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading || !user) {
      return;
    }

    const loadReports = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await API.get("/reports/history");

        const items = Array.isArray(data) ? data : data?.reports || [];

        setReports(items);
      } catch (err) {
        console.error("Report history error:", err);

        setError(
          err.response?.data?.message || "Failed to load report history.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadReports();
  }, [authLoading, user]);

  if (authLoading) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </main>
    );
  }

  if (!user) {
    navigate("/login", {
      replace: true,
    });

    return null;
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background text-foreground">
      <div className="mx-auto w-full max-w-4xl px-4 py-8 md:px-8">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted">
            <Flag className="size-6" />
          </div>

          <div>
            <h1 className="text-2xl font-bold">Report history</h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Review the content you've reported and the status of your reports.
            </p>
          </div>
        </div>

        {/* =====================================================
            ERROR
        ===================================================== */}

        {error && (
          <div className="mt-8 rounded-xl border border-destructive/30 bg-destructive/5 p-5">
            <div className="flex gap-3">
              <AlertCircle className="size-5 shrink-0 text-destructive" />

              <div>
                <p className="font-medium">Couldn't load reports</p>

                <p className="mt-1 text-sm text-muted-foreground">{error}</p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-3 text-sm font-medium underline underline-offset-4"
                >
                  Try again
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            LOADING
        ===================================================== */}

        {loading && (
          <div className="mt-8 space-y-4">
            {Array.from({
              length: 4,
            }).map((_, index) => (
              <div key={index} className="rounded-xl border border-border p-5">
                <div className="h-5 w-1/3 animate-pulse rounded bg-muted" />

                <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-muted" />

                <div className="mt-3 h-3 w-1/4 animate-pulse rounded bg-muted" />
              </div>
            ))}
          </div>
        )}

        {/* =====================================================
            EMPTY
        ===================================================== */}

        {!loading && !error && reports.length === 0 && (
          <div className="mt-10 flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-muted">
              <Flag className="size-8 text-muted-foreground" />
            </div>

            <h2 className="mt-5 text-xl font-semibold">No reports</h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              You haven't reported any content yet. Reports you submit will
              appear here.
            </p>

            <button
              type="button"
              onClick={() => navigate("/home")}
              className="mt-5 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Return to home
            </button>
          </div>
        )}

        {/* =====================================================
            REPORT LIST
        ===================================================== */}

        {!loading && !error && reports.length > 0 && (
          <div className="mt-8 space-y-4">
            {/* COUNT */}

            <div className="text-sm text-muted-foreground">
              {reports.length} {reports.length === 1 ? "report" : "reports"}
            </div>

            {reports.map((report) => {
              const status = report.status || "pending";

              return (
                <article
                  key={report._id || report.id}
                  className="rounded-xl border border-border bg-background p-5 transition-colors hover:bg-muted/30"
                >
                  <div className="flex gap-4">
                    {/* REPORT ICON */}

                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
                      <Flag className="size-5" />
                    </div>

                    {/* CONTENT */}

                    <div className="min-w-0 flex-1">
                      {/* TITLE + STATUS */}

                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h2 className="font-semibold">
                            {getReasonLabel(report.reason || report.category)}
                          </h2>

                          {report.targetType && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              Reported {getTargetTypeLabel(report.targetType)}
                            </p>
                          )}
                        </div>

                        {/* STATUS */}

                        <div className="flex shrink-0 items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-sm">
                          {getStatusIcon(status)}

                          <span>{getStatusLabel(status)}</span>
                        </div>
                      </div>

                      {/* TARGET TITLE */}

                      {report.targetTitle && (
                        <div className="mt-4 rounded-lg bg-muted/50 p-3">
                          <p className="text-xs text-muted-foreground">
                            Reported content
                          </p>

                          <p className="mt-1 line-clamp-2 text-sm font-medium">
                            {report.targetTitle}
                          </p>
                        </div>
                      )}

                      {/* DESCRIPTION */}

                      {report.description && (
                        <div className="mt-4">
                          <p className="text-xs text-muted-foreground">
                            Your report
                          </p>

                          <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            {report.description}
                          </p>
                        </div>
                      )}

                      {/* ADMIN NOTE */}

                      {report.adminNote && (
                        <div className="mt-4 rounded-lg border border-border p-3">
                          <p className="text-xs font-medium">Response</p>

                          <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            {report.adminNote}
                          </p>
                        </div>
                      )}

                      {/* DATE */}

                      {report.createdAt && (
                        <p className="mt-4 text-xs text-muted-foreground">
                          Reported {formatDate(report.createdAt)}
                        </p>
                      )}

                      {/* UPDATED DATE */}

                      {report.updatedAt &&
                        report.updatedAt !== report.createdAt && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            Last updated {formatDate(report.updatedAt)}
                          </p>
                        )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* =====================================================
            FOOTER
        ===================================================== */}

        {!loading && !error && reports.length > 0 && (
          <div className="mt-8 rounded-xl border border-border p-5 text-center">
            <p className="text-sm text-muted-foreground">
              Reports are reviewed by the platform team. The status shown here
              may change as your report is reviewed.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default ReportHistory;
