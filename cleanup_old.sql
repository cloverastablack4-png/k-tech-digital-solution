-- OPTIONAL. Run only AFTER the new admin works. Deletes the OLD content tables that the new site no longer uses.
-- Your leads, admins and site_settings are NOT touched.
drop table if exists public.packages cascade;
drop table if exists public.trainings cascade;
drop table if exists public.services cascade;
