import { fetchNotes } from '@/lib/api';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import NotesClient from './Notes.client';

type NotesByCategoryProps = {
  params: Promise<{ slug: string[] }>;
};

const NotesByCategory = async ({ params }: NotesByCategoryProps) => {
  const page = 1;
  const perPage = 12;
  const search = '';

  const { slug } = await params;
  const category = slug[0] === 'all' ? undefined : slug[0];

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['fetchNotes', { page, perPage, search, category }],
    queryFn: () => fetchNotes(page, perPage, search, category),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={category ?? 'all'} category={category} />
    </HydrationBoundary>
  );
};

export default NotesByCategory;
