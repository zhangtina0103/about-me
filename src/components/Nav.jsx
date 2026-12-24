function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  }
}

export default function Nav() {
  return (
    <nav>
      <div className="nav-inner">
        <a
          href="#about"
          className="nav-brand"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('about');
          }}
        >
          Kristina Zhang
        </a>
      </div>
    </nav>
  );
}
