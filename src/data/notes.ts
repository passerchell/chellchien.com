import { getCollection } from 'astro:content';

/** 已發布的在前（日期新到舊），草稿在後（依 order） */
export async function sortedNotes() {
  const notes = await getCollection('notes');
  const time = (n: (typeof notes)[number]) => n.data.date?.getTime() ?? 0;
  return notes.sort((a, b) =>
    Number(a.data.draft) - Number(b.data.draft) ||
    (a.data.draft ? a.data.order - b.data.order : time(b) - time(a)));
}
