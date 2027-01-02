import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { test, expect } from './fixtures';

// The course finder renders nothing in the credential-less CI build (no courses), so no page sweep
// reaches it. This bundles the island by itself, with invented courses, and presses its answers.

const src = fileURLToPath(new URL('../src', import.meta.url));

const course = (title: string, extra: Record<string, unknown> = {}) => ({
  title,
  href: `/courses/${title.toLowerCase()}/`,
  code: '',
  area: '',
  who: '',
  style: '',
  ornament: 'none',
  color: 'parchment',
  ...extra,
});

const props = {
  idPrefix: 'f',
  kicker: 'Reply card',
  heading: 'Find a course',
  headingId: 'finder',
  intro: 'Three questions.',
  questions: [
    { question: 'First?', options: [{ label: 'Bible', courseId: 'b' }] },
    { question: 'Second?', options: [{ label: 'History', courseId: 'h' }] },
  ],
  question3: 'How?',
  plans: [
    { name: 'Audit', price: '$1', note: '' },
    { name: 'Credit', price: '$2', note: 'Per course' },
  ],
  defaultPlan: 0,
  defaultCourseId: 'd',
  courses: {
    d: course('Default'),
    b: course('Bible'),
    h: course('History', { scheduled: false, cta: '/get-started/?course=history' }),
  },
  resultLabel: 'We suggest',
  ctaLabel: 'Ask about it',
  ctaHref: '/get-started/',
};

test('the course finder follows the answers', async ({ page }) => {
  const out = await build({
    stdin: {
      contents: `
        import { createRoot } from 'react-dom/client';
        import CourseFinder from '@/components/CourseFinder';
        createRoot(document.getElementById('root')).render(<CourseFinder {...${JSON.stringify(props)}} />);
      `,
      loader: 'tsx',
      resolveDir: src,
    },
    alias: { '@': src },
    bundle: true,
    write: false,
    jsx: 'automatic',
    format: 'iife',
    define: { 'process.env.NODE_ENV': '"production"' },
  });
  await page.setContent('<div id="root"></div>');
  await page.addScriptTag({ content: out.outputFiles[0]!.text });

  const result = page.locator('.reply-card__result');
  const title = result.locator('.reply-card__title');
  const cta = result.locator('.reply-card__cta');
  await expect(title).toHaveText('Default');
  await expect(result.locator('.reply-card__plan')).toContainText('Audit');

  const bible = page.getByRole('button', { name: 'Bible' });
  await bible.click();
  await expect(bible).toHaveAttribute('aria-pressed', 'true');
  await expect(title).toHaveText('Bible');

  // Question 2 wins over question 1; a course with no cohort says so.
  const history = page.getByRole('button', { name: 'History' });
  await history.click();
  await expect(title).toHaveText('History');
  await expect(result).toContainText('Not on the timetable yet');
  await expect(cta).toHaveAttribute('href', '/get-started/?course=history');

  // Pressing a chosen answer again clears it.
  await history.click();
  await expect(title).toHaveText('Bible');
  await expect(cta).toHaveAttribute('href', '/get-started/');

  await page.getByRole('button', { name: 'Credit' }).click();
  await expect(result.locator('.reply-card__plan')).toContainText('Credit · $2. Per course.');
});
