alter policy "Workers upload own candidate files" on storage.objects
with check (
  bucket_id = 'candidate-documents'
  and (storage.foldername(name))[1] = (select auth.uid())::text
  and owner_id = (select auth.uid())::text
  and exists (select 1 from public.worker_profiles where user_id = (select auth.uid()))
);
