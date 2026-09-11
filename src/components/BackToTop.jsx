function BackToTop() {
  const handleClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <a href="#!" onClick={handleClick} className="btn btn-lg btn-danger btn-lg-square back-to-top">
      <i className="fas fa-arrow-up"></i>
    </a>
  );
}

export default BackToTop;
