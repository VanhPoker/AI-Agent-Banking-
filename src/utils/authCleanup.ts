
export const cleanupAuthState = () => {
  if (typeof window === "undefined") return;

  try {
    // Xóa các key chuẩn
    localStorage.removeItem("supabase.auth.token");

    // Xóa toàn bộ key liên quan Supabase trong localStorage
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("supabase.auth.") || key.includes("sb-")) {
        localStorage.removeItem(key);
      }
    });

    // Xóa toàn bộ key liên quan Supabase trong sessionStorage (nếu có)
    if (typeof sessionStorage !== "undefined") {
      Object.keys(sessionStorage).forEach((key) => {
        if (key.startsWith("supabase.auth.") || key.includes("sb-")) {
          sessionStorage.removeItem(key);
        }
      });
    }
  } catch (e) {
    // Giữ im lặng để không chặn luồng đăng nhập/đăng ký
    console.warn("[cleanupAuthState] ignored error:", e);
  }
};
