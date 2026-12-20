import dynamic from 'next/dynamic';

export const LazyEditor = dynamic(() => import('@/components/ui/tiptap-editor').then((module) => module.TiptapEditor), {
  ssr: false,
  loading: () => <p className="p-5 text-gray-500">Chargement de l&apos;éditeur...</p>,
});
