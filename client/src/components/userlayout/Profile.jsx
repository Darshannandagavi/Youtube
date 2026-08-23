import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";

const valuesFromUser = (user) =>
  Object.fromEntries(
    (user.profileFields || []).map((field) => {
      const value =
        field.type === "date" && typeof field.value === "string"
          ? field.value.slice(0, 10)
          : field.value;

      return [field.name, value ?? ""];
    }),
  );

function Profile() {
  const { user: sessionUser, loading: authLoading, refreshUser } = useAppAuth();

  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({
    type: "",
    text: "",
  });
  const [uploadingPic, setUploadingPic] = useState(false);

  useEffect(() => {
    if (authLoading) return;

    if (!sessionUser) {
      navigate("/login", { replace: true });
      return;
    }

    API.get("/auth/me")
      .then(({ data }) => {
        setUser(data);
        setForm(valuesFromUser(data));
      })
      .catch((err) =>
        setMessage({
          type: "error",
          text: err.response?.data?.message || "Could not load your profile.",
        }),
      )
      .finally(() => setLoading(false));
  }, [authLoading, navigate, sessionUser]);

  const updateField = (field, event) => {
    const value =
      field.type === "checkbox" ? event.target.checked : event.target.value;

    setForm((current) => ({
      ...current,
      [field.name]: value,
    }));
  };

  const handleSave = async (event) => {
    event.preventDefault();

    setSaving(true);
    setMessage({
      type: "",
      text: "",
    });

    try {
      const { data } = await API.put("/auth/profile", form);

      setUser(data.user);
      setForm(valuesFromUser(data.user));

      await refreshUser();

      setMessage({
        type: "success",
        text: "Profile completed. Redirecting...",
      });

      window.setTimeout(() => {
        navigate(data.user.role === "admin" ? "/admin" : "/home", {
          replace: true,
        });
      }, 500);
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Could not update your profile.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleProfilePicChange = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setMessage({
        type: "error",
        text: "Profile image must be JPG, PNG, or WEBP.",
      });

      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage({
        type: "error",
        text: "Profile image must be smaller than 5MB.",
      });

      return;
    }

    const body = new FormData();

    body.append("profilePic", file);

    setUploadingPic(true);

    setMessage({
      type: "",
      text: "",
    });

    try {
      const { data } = await API.put("/auth/profile-pic", body, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setUser(data.user);

      setMessage({
        type: "success",
        text: "Profile picture updated.",
      });
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Profile image upload failed.",
      });
    } finally {
      setUploadingPic(false);
    }
  };

  if (loading || authLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "var(--bg-main)",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            border: "4px solid var(--border)",
            borderTopColor: "var(--primary)",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }}
        />
      </div>
    );
  }

  if (!user) return null;

  const fields = user.profileFields || [];

  const dashboardPath = user.role === "admin" ? "/admin" : "/home";

  const initials =
    user.name
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";

  const avatarUrl = user.profilePic || user.imageUrl;

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid var(--border)",
    borderRadius: "10px",
    backgroundColor: "var(--bg-input)",
    color: "var(--text-main)",
    fontSize: "14px",
    boxSizing: "border-box",
    outline: "none",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--bg-main)",
        color: "var(--text-main)",
        padding: "40px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "720px",
          margin: "0 auto",
        }}
      >
        {user.profileComplete && (
          <Link
            to={dashboardPath}
            style={{
              display: "inline-block",
              marginBottom: "24px",
              color: "var(--primary)",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "14px",
            }}
          >
            ← Back to dashboard
          </Link>
        )}

        <section
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "20px",
            padding: "36px",
            boxShadow: "var(--shadow)",
          }}
        >
          {/* PROFILE HEADER */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              marginBottom: "28px",
            }}
          >
            <div
              style={{
                position: "relative",
                flex: "0 0 auto",
              }}
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Profile"
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "18px",
                    objectFit: "cover",
                    border: "2px solid var(--border)",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "var(--primary)",
                    color: "var(--primary-foreground)",
                    fontSize: "22px",
                    fontWeight: 900,
                  }}
                >
                  {initials}
                </div>
              )}

              <label
                htmlFor="profilePic"
                title="Upload profile picture"
                style={{
                  position: "absolute",
                  right: "-6px",
                  bottom: "-6px",
                  width: "28px",
                  height: "28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "50%",
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-foreground)",
                  cursor: "pointer",
                  fontSize: "13px",
                  border: "2px solid var(--bg-card)",
                }}
              >
                {uploadingPic ? "…" : "✎"}
              </label>

              <input
                id="profilePic"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleProfilePicChange}
                disabled={uploadingPic}
                style={{
                  display: "none",
                }}
              />
            </div>

            <div>
              <h1
                style={{
                  margin: "0 0 5px",
                  fontSize: "1.65rem",
                  fontWeight: 900,
                }}
              >
                {user.profileComplete
                  ? "Your profile"
                  : "Complete your profile"}
              </h1>

              <p
                style={{
                  margin: 0,
                  color: "var(--text-muted)",
                  fontSize: "14px",
                }}
              >
                {user.profileComplete
                  ? "Keep your application details current."
                  : "Your account is ready. Add the remaining details to continue."}
              </p>
            </div>
          </div>

          {/* ACCOUNT DETAILS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
              padding: "18px",
              marginBottom: "24px",
              borderRadius: "14px",
              backgroundColor: "var(--bg-secondary)",
              border: "1px solid var(--border)",
            }}
          >
            <div>
              <span
                style={{
                  display: "block",
                  color: "var(--text-faint)",
                  fontSize: "11px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  marginBottom: "5px",
                }}
              >
                Account name
              </span>

              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                {user.name}
              </span>
            </div>

            <div>
              <span
                style={{
                  display: "block",
                  color: "var(--text-faint)",
                  fontSize: "11px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  marginBottom: "5px",
                }}
              >
                Account email
              </span>

              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  wordBreak: "break-word",
                }}
              >
                {user.email}
              </span>
            </div>
          </div>

          {/* MESSAGE */}
          {message.text && (
            <div
              style={{
                marginBottom: "20px",
                padding: "12px 14px",
                borderRadius: "10px",
                color: message.type === "success" ? "#10b981" : "#ef4444",
                border:
                  "1px solid " +
                  (message.type === "success"
                    ? "rgba(16,185,129,.3)"
                    : "rgba(239,68,68,.3)"),
                backgroundColor:
                  message.type === "success"
                    ? "rgba(16,185,129,.08)"
                    : "rgba(239,68,68,.08)",
                fontSize: "14px",
              }}
            >
              {message.text}
            </div>
          )}

          {/* PROFILE FORM */}
          {fields.length > 0 ? (
            <form
              onSubmit={handleSave}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              {fields.map((field) => (
                <div
                  key={field.name}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "7px",
                  }}
                >
                  <label
                    htmlFor={field.name}
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "13px",
                      fontWeight: 700,
                    }}
                  >
                    {field.label}
                    {field.required ? " *" : ""}
                  </label>

                  {field.type === "select" ? (
                    <select
                      id={field.name}
                      value={form[field.name] ?? ""}
                      onChange={(event) => updateField(field, event)}
                      required={field.required}
                      style={inputStyle}
                    >
                      <option value="">Select {field.label}</option>

                      {(field.options || []).map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "checkbox" ? (
                    <input
                      id={field.name}
                      type="checkbox"
                      checked={Boolean(form[field.name])}
                      onChange={(event) => updateField(field, event)}
                      style={{
                        width: "18px",
                        height: "18px",
                        accentColor: "var(--primary)",
                      }}
                    />
                  ) : (
                    <input
                      id={field.name}
                      type={field.type || "text"}
                      value={form[field.name] ?? ""}
                      onChange={(event) => updateField(field, event)}
                      required={field.required}
                      placeholder={field.label}
                      style={inputStyle}
                    />
                  )}
                </div>
              ))}

              {/* SAVE BUTTON */}
              <button
                type="submit"
                disabled={saving}
                style={{
                  marginTop: "6px",
                  padding: "13px 20px",
                  border: 0,
                  borderRadius: "10px",
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-foreground)",
                  cursor: saving ? "wait" : "pointer",
                  fontWeight: 800,
                  fontSize: "14px",
                  opacity: saving ? 0.65 : 1,
                  transition: "opacity 0.2s ease, transform 0.2s ease",
                }}
              >
                {saving
                  ? "Saving..."
                  : user.profileComplete
                    ? "Save profile"
                    : "Complete profile"}
              </button>
            </form>
          ) : (
            <div
              style={{
                padding: "18px",
                borderRadius: "12px",
                backgroundColor: "rgba(16,185,129,.08)",
                color: "#10b981",
                fontSize: "14px",
              }}
            >
              Your MongoDB User schema has no additional required profile
              fields.
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Profile;
