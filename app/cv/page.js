import PdfView from '@/components/PdfView';
export const metadata = { title: 'CV, Yosef Ayman' };
export default function Cv() {
  return (<main className="wrap"><h1>My CV</h1>
    <p><a className="btn solid" href="/cv.pdf" download>Download CV</a><a className="btn" href="/cv.pdf">Open PDF</a></p>
    <PdfView src="/cv.pdf" /></main>);
}
