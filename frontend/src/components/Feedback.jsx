export default function Feedback({ type = "info", children }) {
  if (!children) return null;

  const styles = {
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
    error: "border-red-200 bg-red-50 text-red-800",
    info: "border-blue-200 bg-blue-50 text-blue-800",
  };

  return (
    <div className={`mt-4 rounded-lg border px-3.5 py-3 text-sm leading-5 ${styles[type] || styles.info}`} role={type === "error" ? "alert" : "status"}>
      {children}
    </div>
  );
}
