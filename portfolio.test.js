/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

describe('Portfolio Website', () => {
  let document;

  beforeEach(() => {
    const html = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');
    document = new DOMParser().parseFromString(html, 'text/html');
  });

  describe('Resume Section', () => {
    test('correctly embeds the PDF file', () => {
      const resumeEmbed = document.querySelector('.resume-embedded');

      expect(resumeEmbed).not.toBeNull();
      expect(resumeEmbed.tagName.toLowerCase()).toBe('embed');
      expect(resumeEmbed.getAttribute('src')).toBe('/img/JackG_2026_v1.pdf');
      expect(resumeEmbed.getAttribute('type')).toBe('application/pdf');
    });

    test('download button initiates PDF download', () => {
      const downloadButton = document.querySelector('.resume-content a[download]');

      expect(downloadButton).not.toBeNull();
      expect(downloadButton.getAttribute('href')).toBe('/img/JackG_2026_v1.pdf');
      expect(downloadButton.hasAttribute('download')).toBe(true);
      expect(downloadButton.getAttribute('download')).toBe('Jack_Grace_Resume');
      expect(downloadButton.textContent.trim()).toBe('Download');
    });
  });

  describe('Profile Picture', () => {
    test('displays correctly using the correct image source', () => {
      const profilePicture = document.querySelector('.about-image .image-placeholder');

      expect(profilePicture).not.toBeNull();
      expect(profilePicture.tagName.toLowerCase()).toBe('img');
      expect(profilePicture.getAttribute('src')).toBe('img/profilePicture.jpg');
      expect(profilePicture.getAttribute('alt')).toBe('profile picture');
    });
  });

  describe('Utilitarian Design Structure', () => {
    test('section titles use utilitarian label format with § prefix', () => {
      const titles = Array.from(document.querySelectorAll('.section-title'));
      const utilitarian = titles.filter(t => t.textContent.trim().startsWith('§'));
      expect(utilitarian.length).toBe(4);
    });

    test('hero contains a barcode element', () => {
      const barcode = document.querySelector('.hero-barcode');
      expect(barcode).not.toBeNull();
    });

    test('hero barcode contains an SVG', () => {
      const svg = document.querySelector('.hero-barcode svg');
      expect(svg).not.toBeNull();
    });

    test('hero contains a hero-text wrapper', () => {
      const heroText = document.querySelector('.hero-text');
      expect(heroText).not.toBeNull();
    });

    test('hero contains a hero-label element', () => {
      const label = document.querySelector('.hero-label');
      expect(label).not.toBeNull();
      expect(label.textContent.trim()).toBe('PORTFOLIO — 2026');
    });
  });
});
