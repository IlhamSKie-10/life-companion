export default function ThemeToggle() {
  return (
    <button
      onClick={() =>
        document.documentElement.classList.toggle("dark")
      }
    >
      Toggle Theme
    </button>
  );
}
