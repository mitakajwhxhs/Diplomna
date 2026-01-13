import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirm) return setError("Паролите не съвпадат.");
    if (password.length < 6) return setError("Паролата трябва да е поне 6 символа.");

    try {
      setLoading(true);

      const cred = await createUserWithEmailAndPassword(auth, email, password);

      // Display name (по желание)
      await updateProfile(cred.user, { displayName: fullName });

      // Създаваме профил документ (пациент по default)
      await setDoc(doc(db, "users", cred.user.uid), {
        fullName,
        email,
        role: "patient", // после може admin/doctor
        createdAt: serverTimestamp(),
      });

      navigate("/"); // или /doctors
    } catch (err) {
      setError(firebaseMsg(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "40px auto" }}>
      <h2>Регистрация</h2>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 10 }}>
        <input
          placeholder="Три имена"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
        <input
          placeholder="Имейл"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          placeholder="Парола"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          placeholder="Повтори парола"
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
        />

        {error && <div style={{ color: "crimson" }}>{error}</div>}

        <button disabled={loading}>
          {loading ? "Създавам..." : "Създай акаунт"}
        </button>
      </form>
    </div>
  );
}

function firebaseMsg(err) {
  const code = err?.code || "";
  if (code === "auth/email-already-in-use") return "Този имейл вече е регистриран.";
  if (code === "auth/invalid-email") return "Невалиден имейл.";
  if (code === "auth/weak-password") return "Слаба парола.";
  return err?.message || "Грешка. Опитай пак.";
}
