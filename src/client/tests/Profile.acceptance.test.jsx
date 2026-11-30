import { MemoryRouter } from 'react-router-dom';
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Profile from '../components/Profile';

const profile = { name: 'Alex Morgan', education: 'Concordia University', experience: 'Developer', skills: 'React, CSS', role: 'job_seeker', resume: { fileName: 'alex.pdf' } };
const response = (body) => ({ ok: true, json: async () => body });

function mockProfileRequests(currentProfile = profile) {
  return vi.fn(async (url) => {
    switch (url.split('?')[0]) {
      case '/api/user-profile': return response(currentProfile);
      case '/api/applications':
      case '/api/jobs/analytics': return response([]);
      case '/api/profile':
      case '/api/profile/resume': return response({});
      default: throw new Error(`Unexpected request: ${url}`);
    }
  });
}

describe('Profile interactions', () => {
  beforeEach(() => vi.stubGlobal('fetch', mockProfileRequests()));
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

  it('shows profile details and named icon actions, and restores canceled edits', async () => {
    render(<MemoryRouter><Profile/></MemoryRouter>);
    await screen.findByRole('heading', { name: 'Alex Morgan' });
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'alex.pdf' })).toHaveAttribute('href', '/api/profile/resume');
    expect(screen.getByRole('button', { name: 'Delete resume' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Changed' } });
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.getByRole('heading', { name: 'Alex Morgan' })).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/api/applications', { credentials: 'include' });
  });

  it('saves edited fields and returns to the profile summary', async () => {
    render(<MemoryRouter><Profile/></MemoryRouter>);
    await screen.findByText('Alex Morgan');
    fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Experience' }), { target: { value: 'Senior developer' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save changes' }));
    await screen.findByRole('button', { name: 'Edit profile' });
    expect(screen.getByText('Senior developer')).toBeInTheDocument();
    const [url, options] = fetch.mock.calls.find(([requestUrl]) => requestUrl === '/api/profile');
    expect(url).toBe('/api/profile');
    expect(options.body.get('experience')).toBe('Senior developer');
    expect(screen.getByRole('button', { name: 'Edit profile' })).toBeInTheDocument();
  });

  it('previews a selected avatar locally and restores the saved photo on cancel', async () => {
    const create = vi.fn(() => 'blob:avatar-preview');
    const revoke = vi.fn();
    vi.stubGlobal('URL', class extends URL {
      static createObjectURL = create;
      static revokeObjectURL = revoke;
    });
    render(<MemoryRouter><Profile/></MemoryRouter>);
    await screen.findByText('Alex Morgan');
    fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
    fireEvent.change(screen.getByLabelText('Choose profile photo'), { target: { files: [new File(['photo'], 'photo.png', { type: 'image/png' })] } });
    expect(screen.getByAltText('Profile photo preview')).toHaveAttribute('src', 'blob:avatar-preview');
    expect(fetch.mock.calls.some(([url]) => url === '/api/profile')).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.getByAltText('Your profile').getAttribute('src')).toMatch(/^\/api\/profile\/avatar/);
    expect(revoke).toHaveBeenCalledWith('blob:avatar-preview');
  });

  it('deletes a resume and offers upload again', async () => {
    render(<MemoryRouter><Profile/></MemoryRouter>);
    await screen.findByText('alex.pdf');
    fireEvent.click(screen.getByRole('button', { name: 'Delete resume' }));
    await waitFor(() => expect(screen.queryByText('alex.pdf')).not.toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Upload resume' })).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/api/profile/resume', { method: 'DELETE', credentials: 'include' });
  });

  it('keeps the resume panel exclusive to job seekers', async () => {
    vi.stubGlobal('fetch', mockProfileRequests({ ...profile, role: 'recruiter' }));
    render(<MemoryRouter><Profile/></MemoryRouter>);
    await screen.findByText('Alex Morgan');
    expect(await screen.findByText('No applicants in this period yet.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Your hiring overview' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Résumé' })).not.toBeInTheDocument();
  });
});
