
export default function Resume() {
  return (
    <section id="resume" className="section">
      <h2>Resume</h2>
      <div className="card">
        <p>Download my resume below:</p>
        <a
          href="\Bhagyashri-Shingade-Fresher.pdf"
          download={"\Bhagyashri-Shingade-Fresher.pdf"}
          style={{
            color: "#58a6ff",
            paddingTop: 15,
            display: "inline-block",
          }}
        >
          download Resume
        </a>
      </div>
    </section>
  );
}
