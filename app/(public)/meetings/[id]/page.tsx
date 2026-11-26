import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import MeetingDetail from '@/components/MeetingDetail';
import { getBaseUrl } from '@/lib/api';
import { formatMeetingDate } from '@/lib/format';
import { getMeetingById } from '@/lib/meetings-db';
import type { SacramentMeeting } from '@/lib/types';

type Props = {
  params: Promise<{ id: string }>;
};

function parseId(id: string): number | null {
  const value = Number(id);
  return Number.isInteger(value) && value > 0 && value <= 2147483647 ? value : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const meetingId = parseId(id);
  const meeting = meetingId ? await getMeetingById(meetingId) : null;

  if (!meeting) {
    return {
      title: 'Meeting Not Found',
      description: 'The requested sacrament meeting program could not be found.',
    };
  }

  const dateLabel = formatMeetingDate(meeting.date);
  const description = `Sacrament meeting program for ${dateLabel}, presided by ${meeting.presiding} and conducted by ${meeting.conducting}.`;

  return {
    title: dateLabel,
    description,
    openGraph: {
      title: `Sacrament Meeting – ${dateLabel}`,
      description,
    },
  };
}

async function fetchMeeting(id: string): Promise<SacramentMeeting | null> {
  const baseUrl = await getBaseUrl();
  const response = await fetch(`${baseUrl}/api/meetings/${id}`, { cache: 'no-store' });

  if (response.status === 400 || response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error('Failed to load meeting');
  }

  return (await response.json()) as SacramentMeeting;
}

export default async function MeetingPage({ params }: Props) {
  const { id } = await params;
  const meeting = await fetchMeeting(id);

  if (!meeting) {
    notFound();
  }

  return <MeetingDetail meeting={meeting} />;
}