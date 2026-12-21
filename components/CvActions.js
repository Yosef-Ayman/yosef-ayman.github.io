'use client';
export default function CvActions() {
  return (<div className="actions"><a className="btn solid" href="/cv.pdf" download>Download CV</a><button className="btn" onClick={() => window.print()}>Print this page</button></div>);
}
