// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { eventsData } from './data/events';
import { teamData } from './data/team';
import { CountdownTimer } from './components/events/CountdownTimer';

function renderAt(route: string) {
  return render(
    <MemoryRouter
      initialEntries={[route]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AppRoutes />
    </MemoryRouter>
  );
}

describe('MSLC Website Virtual DOM & Interactive Verification', () => {
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;
  let consoleWarnSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    window.scrollTo = vi.fn();
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => { });
    consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => { });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
    expect(consoleWarnSpy).not.toHaveBeenCalled();
    consoleErrorSpy.mockRestore();
    consoleWarnSpy.mockRestore();
  });

  it('renders Home page sections, inauguration poster, countdown, and footer cleanly', () => {
    renderAt('/');

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Learn.Build.Create.');
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /More Than a Community\.\s*A Learning Community\./i,
      })
    ).toBeTruthy();
    expect(screen.getAllByText(eventsData[0].venue).length).toBeGreaterThanOrEqual(1);

    const posterImgs = screen.getAllByAltText(/Inaugural Session poster/i) as HTMLImageElement[];
    expect(posterImgs.length).toBeGreaterThanOrEqual(1);
    for (const img of posterImgs) {
      expect(img.getAttribute('src')).toBeTruthy();
    }

    expect(document.title).toContain('Home | Microsoft Learn Student Community');
    expect(screen.getByRole('link', { name: /Skip to main content/i })).toBeTruthy();

    // Verify mlsc-logo1-updated.png is rendered transparently across header, hero, technology strip, join banner, and footer
    const logoImgs = document.querySelectorAll('img[src*="mlsc-logo1-updated"]');
    expect(logoImgs.length).toBe(5);
    for (const img of logoImgs) {
      expect(img.className).not.toContain('bg-white');
    }

    // All 13 members must appear directly in the Homepage DOM grouped by team
    expect(screen.getByRole('heading', { level: 3, name: 'Core Leadership' })).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Power Tools / Technical Team' })
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Web Development Team' })
    ).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Management Team' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Media Team' })).toBeTruthy();

    for (const member of teamData) {
      expect(screen.getByText(member.name)).toBeTruthy();
    }
    expect(screen.queryByText('BS')).toBeNull();

    // Verify all 13 members use actual photos including Chakradhar Sarma
    const chakradharImg = screen.getByAltText(/B\. V\. N\. Chakradhar Sarma/i) as HTMLImageElement;
    expect(chakradharImg.getAttribute('src')).toBeTruthy();
    expect(chakradharImg.className).toContain('object-cover');
    expect(chakradharImg.style.objectPosition).toBe('50% 24%');

    // Verify full-body portraits use targeted object-cover framing so faces remain centered
    const harshiniImg = screen.getByAltText(/P\. Harshini Padmavathi/i) as HTMLImageElement;
    expect(harshiniImg.className).toContain('object-cover');
    expect(harshiniImg.style.objectPosition).toBe('50% 22%');
    const riyaImg = screen.getByAltText(/Riya Chowdary/i) as HTMLImageElement;
    expect(riyaImg.className).toContain('object-cover');
    expect(riyaImg.style.objectPosition).toBe('50% 28%');
    const mohitImg = screen.getByAltText(/Mohit/i) as HTMLImageElement;
    expect(mohitImg.className).toContain('object-cover');
    expect(mohitImg.style.objectPosition).toBe('50% 72%');
    expect(screen.getAllByText('CSE-AI')).toHaveLength(6);
  });

  it('renders About and Contact pages, and routes /projects to 404', () => {
    renderAt('/about');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('About Us');
    expect(screen.getByText('Learn. Build. Grow. Together.')).toBeTruthy();
    expect(screen.getByText('Our Mission')).toBeTruthy();
    expect(screen.getByText('Our Vision')).toBeTruthy();

    // Verify About page displays official MLSC logo asset in the page header
    const aboutLogo = screen.getByAltText(/Microsoft Learn Student Community VIIT Logo/i) as HTMLImageElement;
    expect(aboutLogo).toBeTruthy();
    expect(aboutLogo.getAttribute('src')).toContain('mlsc-logo1-updated');
    cleanup();

    renderAt('/projects');
    expect(screen.getByText('Page not found')).toBeTruthy();
    cleanup();

    renderAt('/contact');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Get in Touch');
    expect(
      screen.getAllByText(/Vignan's Institute of Information Technology/i).length
    ).toBeGreaterThanOrEqual(1);

    // Verify official email mlscviit@gmail.com is rendered and clickable with mailto:
    const emailLinks = screen.getAllByRole('link', { name: /mlscviit@gmail\.com/i });
    expect(emailLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of emailLinks) {
      expect(link.getAttribute('href')).toBe('mailto:mlscviit@gmail.com');
    }

    // Verify official social links are wired with secure target="_blank"
    const linkedInLinks = screen.getAllByRole('link', { name: /LinkedIn/i });
    expect(linkedInLinks.length).toBeGreaterThanOrEqual(1);
    expect(linkedInLinks[0].getAttribute('href')).toBe('https://www.linkedin.com/company/mlsc-viit-28/');
    expect(linkedInLinks[0].getAttribute('target')).toBe('_blank');

    const instagramLinks = screen.getAllByRole('link', { name: /Instagram/i });
    expect(instagramLinks.length).toBeGreaterThanOrEqual(1);
    expect(instagramLinks[0].getAttribute('href')).toBe('https://www.instagram.com/mlscviit/');
    expect(instagramLinks[0].getAttribute('target')).toBe('_blank');

    const youtubeLinks = screen.getAllByRole('link', { name: /YouTube/i });
    expect(youtubeLinks.length).toBeGreaterThanOrEqual(1);
    expect(youtubeLinks[0].getAttribute('href')).toBe('https://www.youtube.com/@MLSCVIIT');
    expect(youtubeLinks[0].getAttribute('target')).toBe('_blank');

    // Verify official WhatsApp channel link is wired with secure target="_blank"
    const whatsappLinks = screen.getAllByRole('link', { name: /WhatsApp/i });
    expect(whatsappLinks.length).toBeGreaterThanOrEqual(1);
    expect(whatsappLinks[0].getAttribute('href')).toBe('https://chat.whatsapp.com/EceqUfUjh1R9hz247BhF22');
    expect(whatsappLinks[0].getAttribute('target')).toBe('_blank');

    // Verify QR code card is present on Contact page
    const contactQr = screen.getByAltText(/MLSC VIIT 25-29 WhatsApp group scanner QR code/i);
    expect(contactQr).toBeTruthy();

    // Verify Contact page displays official MLSC logo in the header
    const contactHeaderLogo = screen.getByAltText(/Microsoft Learn Student Community VIIT Logo/i) as HTMLImageElement;
    expect(contactHeaderLogo).toBeTruthy();
    expect(contactHeaderLogo.getAttribute('src')).toContain('mlsc-logo1-updated');
  });

  it('filters events interactively and opens EventDetail page', () => {
    renderAt('/events');

    // Verify Events page displays official MLSC logo in the header
    const eventsHeaderLogo = screen.getByAltText(/Microsoft Learn Student Community VIIT Logo/i) as HTMLImageElement;
    expect(eventsHeaderLogo).toBeTruthy();
    expect(eventsHeaderLogo.getAttribute('src')).toContain('mlsc-logo1-updated');

    expect(screen.getByText('Showing 1 event')).toBeTruthy();

    const workshopsTab = screen.getByRole('tab', { name: 'Workshops' });
    fireEvent.click(workshopsTab);
    expect(workshopsTab.getAttribute('aria-selected')).toBe('true');
    expect(screen.getByText('No upcoming Workshops scheduled yet')).toBeTruthy();

    const allTab = screen.getByRole('tab', { name: 'All' });
    fireEvent.click(allTab);
    expect(screen.getByText('Showing 1 event')).toBeTruthy();

    expect(screen.getByRole('heading', { level: 2, name: 'Upcoming Events' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Previous Events' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Earlier Events' })).toBeTruthy();

    const detailsLink = screen.getByRole('link', { name: /View Details/i });
    fireEvent.click(detailsLink);

    expect(screen.getByText('Session Agenda & Highlights')).toBeTruthy();
    expect(screen.getByText('Team Introduction')).toBeTruthy();
    expect(screen.getByText('Community Onboarding')).toBeTruthy();
  });

  it('renders all 13 team members grouped by team and toggles grouping between Team and Designation', () => {
    renderAt('/team');

    expect(teamData).toHaveLength(13);
    expect(screen.getByText('13 Team Entries')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Core Leadership' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Technical Teams' })).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 3, name: /Power Tools & Technical Team/i })
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Web Development Team' })
    ).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Management Team' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Media Team' })).toBeTruthy();
    expect(screen.getByText('P. Harshini Padmavathi')).toBeTruthy();
    expect(screen.getByText('G. Preetham Saxon')).toBeTruthy();
    expect(screen.getByText('B. V. N. Chakradhar Sarma')).toBeTruthy();
    expect(screen.getByText('Kushal Pureti')).toBeTruthy();

    // Verify Team page displays official MLSC logo in the header
    const teamHeaderLogo = screen.getByAltText(/Microsoft Learn Student Community VIIT Logo/i) as HTMLImageElement;
    expect(teamHeaderLogo).toBeTruthy();
    expect(teamHeaderLogo.getAttribute('src')).toContain('mlsc-logo1-updated');

    const allImgs = screen.getAllByRole('img') as HTMLImageElement[];
    const teamPhotos = allImgs.filter((img) => img !== teamHeaderLogo);
    expect(teamPhotos).toHaveLength(13);
    for (const photo of teamPhotos) {
      expect(photo.getAttribute('src')).toBeTruthy();
    }
    expect(screen.queryByText('BS')).toBeNull();

    const byDesignationBtn = screen.getByRole('button', { name: 'Group by Designation' });
    fireEvent.click(byDesignationBtn);
    expect(byDesignationBtn.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('heading', { level: 2, name: 'Power Tools Team' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Web Development Team' })).toBeTruthy();

    const byTeamBtn = screen.getByRole('button', { name: 'Group by Team' });
    fireEvent.click(byTeamBtn);
    expect(byTeamBtn.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('heading', { level: 2, name: 'Core Leadership' })).toBeTruthy();
  });

  it('toggles FAQ accordion items on Join page and filters Resources with safe external links', () => {
    renderAt('/join');

    const firstFaqBtn = screen.getByRole('button', {
      name: /Who is eligible to join the Microsoft Learn Student Community/i,
    });
    const secondFaqBtn = screen.getByRole('button', {
      name: /Is there any membership fee to join MSLC/i,
    });

    expect(firstFaqBtn.getAttribute('aria-expanded')).toBe('true');
    expect(secondFaqBtn.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(secondFaqBtn);
    expect(firstFaqBtn.getAttribute('aria-expanded')).toBe('false');
    expect(secondFaqBtn.getAttribute('aria-expanded')).toBe('true');
    cleanup();

    renderAt('/resources');

    // Verify Resources page displays official MLSC logo in the header
    const resourcesHeaderLogo = screen.getByAltText(/Microsoft Learn Student Community VIIT Logo/i) as HTMLImageElement;
    expect(resourcesHeaderLogo).toBeTruthy();
    expect(resourcesHeaderLogo.getAttribute('src')).toContain('mlsc-logo1-updated');

    const azureTab = screen.getByRole('tab', { name: 'Azure / Cloud' });
    fireEvent.click(azureTab);
    expect(screen.getByText('2 resources')).toBeTruthy();

    const externalLinks = screen.getAllByRole('link', { name: /Open Resource/i });
    expect(externalLinks.length).toBe(2);
    for (const link of externalLinks) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });

  it('opens mobile navigation menu, closes on Escape key, and closes when clicking Join Community', () => {
    renderAt('/join');

    const toggleBtn = screen.getByRole('button', { name: 'Open menu' });
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(toggleBtn);
    const mobileDialog = screen.getByRole('dialog', { name: 'Mobile Navigation' });
    expect(mobileDialog).toBeTruthy();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: 'Mobile Navigation' })).toBeNull();

    fireEvent.click(toggleBtn);
    const reopenedDialog = screen.getByRole('dialog', { name: 'Mobile Navigation' });
    const mobileJoinLink = reopenedDialog.querySelector('a[href="/join"]') as HTMLAnchorElement;
    expect(mobileJoinLink).toBeTruthy();
    fireEvent.click(mobileJoinLink);
    expect(screen.queryByRole('dialog', { name: 'Mobile Navigation' })).toBeNull();
  });

  it('handles 404 route cleanly', () => {
    renderAt('/does-not-exist');
    expect(screen.getByText('Page not found')).toBeTruthy();
  });

  it('transitions CountdownTimer in real time from upcoming -> live -> completed', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-28T09:29:59+05:30'));

    render(
      <CountdownTimer
        startDateTime="2026-11-28T09:30:00+05:30"
        endDateTime="2026-11-28T12:30:00+05:30"
      />
    );

    expect(screen.getByText('01')).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByText('The inauguration is happening now.')).toBeTruthy();

    act(() => {
      vi.setSystemTime(new Date('2026-11-28T12:30:00+05:30'));
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByText('Event completed')).toBeTruthy();
    vi.useRealTimers();
  });

  it('renders Join page with WhatsApp scanner card, verified invite link, and opens JoinCommunityModal from hero and banner', () => {
    renderAt('/join');

    // Check scanner image and WhatsApp invite link
    const scannerImg = screen.getByAltText(/MLSC VIIT 25-29 WhatsApp group scanner QR code/i) as HTMLImageElement;
    expect(scannerImg).toBeTruthy();
    expect(scannerImg.getAttribute('src')).toBeTruthy();

    const joinLinks = screen.getAllByRole('link', { name: /Join WhatsApp Group/i });
    expect(joinLinks.length).toBeGreaterThanOrEqual(1);
    expect(joinLinks[0].getAttribute('href')).toBe('https://chat.whatsapp.com/EceqUfUjh1R9hz247BhF22');
    expect(joinLinks[0].getAttribute('target')).toBe('_blank');
    expect(joinLinks[0].getAttribute('rel')).toBe('noopener noreferrer');

    expect(screen.getByText(/Ready to join the MSLC community\?/i)).toBeTruthy();
    expect(screen.getByText('MLSC VIIT 25-29')).toBeTruthy();
    cleanup();

    // Verify clicking Join the Community on Home opens the modal with scanner and link
    renderAt('/');
    const joinCommunityButtons = screen.getAllByRole('button', { name: /Join the Community/i });
    expect(joinCommunityButtons.length).toBeGreaterThanOrEqual(1);

    fireEvent.click(joinCommunityButtons[0]);
    const modalDialog = screen.getByRole('dialog', { name: /Join the Community/i });
    expect(modalDialog).toBeTruthy();

    const modalScanner = screen.getAllByAltText(/MLSC VIIT 25-29 WhatsApp group scanner QR code/i);
    expect(modalScanner.length).toBeGreaterThanOrEqual(1);

    const modalJoinLink = screen.getByRole('link', { name: /Join WhatsApp Group/i });
    expect(modalJoinLink.getAttribute('href')).toBe('https://chat.whatsapp.com/EceqUfUjh1R9hz247BhF22');

    // Close modal via close button
    const closeBtn = screen.getByRole('button', { name: /Close dialog/i });
    fireEvent.click(closeBtn);
    expect(screen.queryByRole('dialog', { name: /Join the Community/i })).toBeNull();
  });
});
