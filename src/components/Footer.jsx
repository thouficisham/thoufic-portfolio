import { FOOTER_TEXT } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="relative z-[1] px-[8vw] max-[700px]:px-[6vw] py-10 border-t border-line text-[14px] text-muted text-center">
      {FOOTER_TEXT}
    </footer>
  );
}
