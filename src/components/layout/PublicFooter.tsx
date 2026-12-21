export default function PublicFooter() {
  return (
    <footer>
      <div className="frame bar">
        <strong>© {new Date().getFullYear()} Shri Krishna Inter College</strong>
        <div className="actions">
          <a href="https://www.instagram.com/skicgaddopur/">Instagram</a>
          <a href="https://whatsapp.com/channel/0029VbAk4FJ3WHTWVRd3KI07">
            WhatsApp
          </a>
          <a href="/admin-login">Admin login</a>
        </div>
      </div>
    </footer>
  );
}
