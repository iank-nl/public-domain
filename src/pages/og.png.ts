import sharp from 'sharp';
import { site } from '../site.config';

/** The social preview image, drawn at build time so it follows the site name. */
export async function GET() {
  const name = site.name.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#f4f2ec"/>
    <g transform="translate(72 64) scale(2.5)">
      <rect width="32" height="32" rx="7" fill="#23292f"/>
      <clipPath id="c"><rect x="11" y="4" width="10" height="24" rx="5"/></clipPath>
      <g clip-path="url(#c)">
        <rect x="11" y="4" width="10" height="24" fill="#e3dfd2"/>
        <path d="M11 12.5 21 9.5V28H11z" fill="#e2b04a"/>
        <path d="M11 18.5 21 15.5V28H11z" fill="#6fa597"/>
        <path d="M11 24 21 21V28H11z" fill="#ff6a3d"/>
      </g>
    </g>
    <text x="180" y="130" font-family="Georgia, serif" font-size="96" fill="#15181c">${name}</text>
    <text x="72" y="236" font-family="Georgia, serif" font-size="44" fill="#4b525b">Software, secure all the way down.</text>
    <path fill="#e3dfd2" d="M0 350C200 300 410 390 620 346S1000 296 1200 340V630H0Z"/>
    <path fill="#e2b04a" d="M0 420C240 470 430 396 660 430S1010 470 1200 412V630H0Z"/>
    <path fill="#6fa597" d="M0 500C170 468 370 470 590 506S1000 540 1200 480V630H0Z"/>
    <path fill="#23292f" d="M0 570C280 606 510 590 760 560S1040 590 1200 576V630H0Z"/>
  </svg>`;

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
