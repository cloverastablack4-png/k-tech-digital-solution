-- K-Tech admin backend, phase 1. Safe to run more than once.
-- Run in Supabase > SQL Editor of the K-Tech project (the one with your old site data).

-- 0. Admin check (keeps your existing is_admin() / admins table if they already exist)
do $$ begin
  if not exists (select 1 from pg_tables where schemaname='public' and tablename='admins') then
    create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);
    alter table public.admins enable row level security;
  end if;
  if not exists (select 1 from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname='is_admin') then
    execute 'create function public.is_admin() returns boolean language sql security definer set search_path=public as $f$ select exists (select 1 from public.admins where user_id = auth.uid()) $f$';
  end if;
end $$;

-- 1. Tables
create table if not exists public.site_settings (key text primary key, value jsonb);
create table if not exists public.institutes (
  id uuid primary key default gen_random_uuid(), name text not null, area text, logo_url text, photo_url text,
  address text, map_query text, coordinator text, coordinator_phone text,
  sort_order int default 0, is_active boolean default true, created_at timestamptz default now());
create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(), name text not null, kind text, short text, about text,
  logo_url text, cover_url text, website text,
  sort_order int default 0, is_active boolean default true, created_at timestamptz default now());
create table if not exists public.course_groups (
  id uuid primary key default gen_random_uuid(), name text not null unique, icon text, text text,
  sort_order int default 0, is_active boolean default true);
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(), name text not null, group_name text not null, icon text, text text,
  learn text[] default '{}', tags text[] default '{}', duration text, hours text, outline_url text,
  sort_order int default 0, is_active boolean default true, created_at timestamptz default now());
create table if not exists public.service_items (
  id uuid primary key default gen_random_uuid(), category text not null default 'ai', icon text, name text not null, text text,
  features text[] default '{}', tags text[] default '{}', fit text,
  sort_order int default 0, is_active boolean default true, created_at timestamptz default now());

-- 2. Security: everyone reads active rows, only the admin writes
do $$ declare t text; begin
  foreach t in array array['institutes','partners','course_groups','courses','service_items','site_settings'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "ktech public read" on public.%I', t);
    execute format('drop policy if exists "ktech admin all" on public.%I', t);
    if t = 'site_settings' then
      execute format('create policy "ktech public read" on public.%I for select using (true)', t);
    else
      execute format('create policy "ktech public read" on public.%I for select using (is_active = true or public.is_admin())', t);
    end if;
    execute format('create policy "ktech admin all" on public.%I for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- 3. Image / PDF storage (public read, admin upload)
insert into storage.buckets (id, name, public) values ('site-media','site-media',true) on conflict (id) do nothing;
drop policy if exists "ktech media read" on storage.objects;
drop policy if exists "ktech media admin" on storage.objects;
create policy "ktech media read" on storage.objects for select using (bucket_id = 'site-media');
create policy "ktech media admin" on storage.objects for all using (bucket_id = 'site-media' and public.is_admin()) with check (bucket_id = 'site-media' and public.is_admin());

-- 4. Starting content (copied from the current website; only inserted if the table is empty)
do $$ begin if not exists (select 1 from public.institutes) then insert into public.institutes (name,area,logo_url,photo_url,address,map_query,coordinator,coordinator_phone,sort_order) values
('Future Gen Skills','Chuburji','/institutes/fgs.webp',null,null,'Future Gen Skills Chuburji Lahore',null,null,1),
('Star Institute','Iqbal Town','/institutes/star.webp',null,null,'Star Institute Iqbal Town Lahore',null,null,2),
('The Cave Academy','Township','/institutes/cave.webp',null,null,'The Cave Academy Township Lahore',null,null,3),
('Hajvery Skills Institute','Riwaz Garden','/institutes/hajvery.webp',null,null,'Hajvery Skills Institute Riwaz Garden Lahore',null,null,4);
end if; end $$;

do $$ begin if not exists (select 1 from public.partners) then insert into public.partners (name,kind,short,about,logo_url,cover_url,website,sort_order) values
('YUSRA Foundation','Foundation','Partner for the Digital Marketing with AI training program.','YUSRA Foundation partners with K-Tech to bring the Digital Marketing with AI training program to its community.',null,null,null,1),
('Demo Partner One','College','A sample college partner. Replace this text with a one or two line description.','This is a demo profile. Add the partner''s full story here: who they are, what they do, and how they work with K-Tech, for example running a free skills seminar and student programs.','/partners/demo1-logo.webp','/partners/demo1-cover.webp','https://example.com',2),
('Demo Partner Two','Organization','A sample organization partner. Replace this text with a short description.','This is a demo profile. Describe the organization, its mission and the program you run together.','/partners/demo2-logo.webp','/partners/demo2-cover.webp','https://example.com',3),
('Demo Partner Three','Business','A sample business partner. Replace this text with a short description.','This is a demo profile. Describe the company, what it does and how it collaborates with K-Tech, such as hiring interns or joint projects.','/partners/demo3-logo.webp','/partners/demo3-cover.webp','https://example.com',4);
end if; end $$;

do $$ begin if not exists (select 1 from public.course_groups) then insert into public.course_groups (name,icon,text,sort_order) values
('AI & Automation','bot','Use AI to create content, build agents and automate real business work.',1),
('Digital Marketing & Search','grow','Get found on Google and in AI answers, and turn attention into leads.',2),
('E-Commerce & Freelancing','pos','Start selling online, locally or globally, or work as a virtual assistant for clients abroad.',3),
('Web & App Development','web','Build and launch websites and mobile apps, with or without AI tools.',4),
('Social Media Income','share','Turn your channels into income on YouTube, Facebook and TikTok.',5);
end if; end $$;

do $$ begin if not exists (select 1 from public.courses) then insert into public.courses (name,group_name,icon,text,learn,tags,duration,hours,outline_url,sort_order) values
('AI Content Creation','AI & Automation','pen','Create posts, images, videos and written content in a fraction of the usual time using AI tools.',array['Writing with AI and prompt basics','AI images, graphics and video','Content plans for social media','Build a content workflow you can reuse']::text[],array['ChatGPT','Image AI','Video AI','Content']::text[],null,null,'/outlines/ai-content-creation.pdf',1),
('Generative AI','AI & Automation','spark','Understand how generative AI works and use it confidently for study, work and business.',array['How large language models work','Prompt, loop and context engineering','Use AI for research, writing and analysis','Real tasks and a final project']::text[],array['LLMs','Prompting','Research','Productivity']::text[],null,null,'/outlines/generative-ai.pdf',2),
('Agentic AI','AI & Automation','bot','Go from chatting with AI to building agents that take actions and finish tasks on their own.',array['What agents are and how they decide','Tools, memory and knowledge for agents','Build a customer-support AI agent','Connect agents to apps and data']::text[],array['AI Agents','Tools','RAG','n8n']::text[],null,null,'/outlines/agentic-ai.pdf',3),
('Business Automation','AI & Automation','flow','Replace repetitive office work with no-code workflows that run every day without you.',array['Automation tools, APIs and webhooks','Build an AI lead-automation workflow','Connect forms, sheets, email and WhatsApp','Automate reports and follow-ups']::text[],array['n8n','Zapier','Make','No-code']::text[],null,null,'/outlines/business-automation.pdf',4),
('Digital Marketing','Digital Marketing & Search','grow','Everything needed to run marketing for a business, with AI tools used throughout.',array['Marketing strategy and funnels','Meta Ads and Google Ads','Content creation and graphics','Video editing for social media']::text[],array['Meta Ads','Google Ads','Content','Funnels']::text[],'2 months','24 classes, 90 minutes each','/outlines/digital-marketing.pdf',5),
('SEO','Digital Marketing & Search','seo','Rank websites on Google with keyword research, on-page work, technical fixes and links.',array['Keyword and search intent research','On-page and technical SEO','Local SEO and Google Business Profile','Reports and audits for clients']::text[],array['Keywords','On-page','Technical','Local']::text[],null,null,'/outlines/seo.pdf',6),
('GEO','Digital Marketing & Search','lang','Generative Engine Optimization: get a brand mentioned and recommended inside AI-generated answers.',array['How AI engines choose what to cite','Content and entity signals that get cited','Track brand visibility in AI answers','Plan a GEO strategy for a business']::text[],array['AI Search','Citations','Entities','Strategy']::text[],null,null,'/outlines/geo.pdf',7),
('AEO','Digital Marketing & Search','chat','Answer Engine Optimization: structure content so voice assistants and search answer boxes pick it.',array['Question-led content and FAQs','Featured snippets and answer boxes','Structured data and schema','Measure answer visibility']::text[],array['Snippets','Schema','FAQs','Voice']::text[],null,null,'/outlines/aeo.pdf',8),
('AIO','Digital Marketing & Search','eye','AI Overview Optimization: appear in Google AI Overviews and other AI summaries.',array['How AI Overviews are built','Write content that gets summarised','Authority and trust signals','Audit pages for AI Overview chances']::text[],array['AI Overviews','Authority','Content','Audit']::text[],null,null,'/outlines/aio.pdf',9),
('SXO','Digital Marketing & Search','ok','Search Experience Optimization: combine SEO and user experience so visitors do not just arrive, they convert.',array['Search intent and page experience','UX, speed and mobile usability','Conversion-focused page design','Test and improve landing pages']::text[],array['UX','CRO','Speed','Landing pages']::text[],null,null,'/outlines/sxo.pdf',10),
('E-Commerce (Local)','E-Commerce & Freelancing','pos','Start and run an online business for Pakistani customers on your own store and local marketplaces.',array['Business models and product research','Sourcing and suppliers in Pakistan','Shopify, Daraz and Markaz','Branding, ads and a final store project']::text[],array['Shopify','Daraz','Markaz','Local ads']::text[],'24 days','36 hours','/outlines/e-commerce-local.pdf',11),
('E-Commerce (Global)','E-Commerce & Freelancing','db','Sell to international customers: global marketplaces, international shipping and cross-border payments.',array['Global product research and niches','Amazon and other marketplaces','Shipping, payments and compliance basics','International ads and store setup']::text[],array['Amazon','Shopify','Export','Global ads']::text[],'24 days','36 hours','/outlines/e-commerce-global.pdf',12),
('Virtual Assistant (VA)','E-Commerce & Freelancing','team','Learn to run admin, store and customer work for clients remotely, and start earning as a freelancer.',array['Email, calendar and admin management','Store, product listing and order support','AI tools for research and daily tasks','Freelance profiles and client proposals']::text[],array['Admin','Store Help','AI Tools','Freelance']::text[],null,null,'/outlines/virtual-assistant-va.pdf',13),
('Web Development with AI','Web & App Development','web','Build websites faster using AI coding tools, from first page to live deployment.',array['HTML, CSS and JavaScript basics','AI-assisted coding and debugging','Responsive design and deployment','Build and launch real projects']::text[],array['AI Coding','HTML','CSS','JavaScript']::text[],'24 days','36 hours','/outlines/web-development-with-ai.pdf',14),
('Web Development without AI','Web & App Development','code','Learn the fundamentals the traditional way, so you understand every line you write.',array['HTML, CSS and JavaScript from scratch','UI/UX basics and responsive layouts','React and real-world projects','Git, hosting and deployment']::text[],array['HTML','CSS','JavaScript','React']::text[],'24 days','36 hours','/outlines/web-development-without-ai.pdf',15),
('App Development','Web & App Development','ph','Design and build mobile apps for Android and iOS, then test and publish them to the app stores.',array['App ideas, UI design and user flows','Build cross-platform mobile apps','Connect apps to APIs and databases','Testing and publishing on the stores']::text[],array['Mobile Apps','UI Design','APIs','Publishing']::text[],null,null,'/outlines/app-development.pdf',16),
('YouTube Monetization','Social Media Income','play','Start and grow a YouTube channel, meet the monetization rules and build steady income from videos.',array['Niche, channel setup and branding','Video planning, editing and thumbnails','YouTube SEO and Shorts growth','Partner Program rules and income streams']::text[],array['YouTube','Shorts','Thumbnails','Monetization']::text[],null,null,'/outlines/youtube-monetization.pdf',17),
('Facebook Monetization','Social Media Income','share','Grow a Facebook page, meet the monetization rules and earn from your content and reach.',array['Page setup, niche and branding','Reels, posts and content planning','Facebook growth and audience building','Monetization rules and income streams']::text[],array['Facebook','Reels','Page Growth','Monetization']::text[],null,null,'/outlines/facebook-monetization.pdf',18),
('TikTok Monetization','Social Media Income','msg','Grow a TikTok account with short videos, meet the monetization rules and earn from your audience.',array['Account setup, niche and trends','Short video creation and editing','TikTok growth and audience building','Monetization rules and income streams']::text[],array['TikTok','Short Video','Trends','Monetization']::text[],null,null,'/outlines/tiktok-monetization.pdf',19);
end if; end $$;

do $$ begin if not exists (select 1 from public.service_items) then insert into public.service_items (category,icon,name,text,features,tags,fit,sort_order) values
('ai','bot','Custom AI Agents','Task-specific agents that complete work end to end, not just chat.',array['Lead qualification and routing','Order and ticket tracking','Appointment booking']::text[],array['WhatsApp','CRM','Web']::text[],'Clinics, retail, service teams',1),
('ai','chat','AI Chatbots','Website and WhatsApp chatbots that answer in Urdu and English.',array['Support and FAQ answers','Lead capture into your CRM','Hand-off to a human when needed']::text[],array['Urdu','English','WhatsApp']::text[],'Shops, schools, agencies',2),
('ai','ph','AI Calling Agents','Voice AI that makes and receives calls for your business.',array['Reminders and confirmations','Inbound call handling','Call summaries saved automatically']::text[],array['Inbound','Outbound','Urdu']::text[],'Clinics, delivery, collections',3),
('ai','flow','AI Automation','Connect your tools so repeat work runs by itself.',array['CRM and sheet integrations','Follow-up sequences','Reports sent on schedule']::text[],array['Workflows','Integrations']::text[],'Any team with manual routines',4),
('ai','db','RAG & Knowledge Systems','AI that answers from your own documents and data.',array['Trained on your files','Staff and customer assistants','Answers with sources']::text[],array['Documents','Q&A']::text[],'Institutes, support teams',5),
('development','web','Web Development','Fast websites and web apps, WordPress and custom.',array['Business and e-commerce sites','SEO-ready from day one','Easy content updates']::text[],array['WordPress','Next.js','Shopify']::text[],'All businesses',6),
('development','code','App Development','Mobile and web apps built around your process.',array['Android and iOS','Admin dashboards','Maintenance and updates']::text[],array['Mobile','Web app']::text[],'Startups, service firms',7),
('development','db','Custom Software','Internal tools and systems built to your workflow.',array['Replaces spreadsheets','Role-based access','Integrates with existing tools']::text[],array['Internal tools','SaaS']::text[],'Growing teams',8),
('development','pen','UI/UX Design','Clear, usable interfaces designed before any code is written.',array['Wireframes and prototypes','Design systems','Usability review']::text[],array['Figma','Prototype']::text[],'Product teams',9),
('development','pos','POS Systems','Billing, stock and daily reports for shops and restaurants.',array['Fast billing and receipts','Live stock tracking','Daily sales reports']::text[],array['Retail','Restaurant']::text[],'Retail, restaurants',10),
('development','erp','ERP Systems','Inventory, accounts, HR and operations in one system.',array['Modules you pick','Multi-branch support','Management reports']::text[],array['Inventory','Accounts','HR']::text[],'Distributors, manufacturers',11),
('development','crm','CRM Systems','Leads, customers and follow-ups in one place.',array['Lead pipeline','Follow-up reminders','WhatsApp and call logs']::text[],array['Leads','Follow-ups']::text[],'Sales teams, institutes',12),
('growth','seo','SEO','Rank on Google for the searches that bring customers to you.',array['Technical and local SEO','Content and keyword strategy','Monthly ranking reports']::text[],array['Local','Technical','Content']::text[],'Businesses that want organic leads',13),
('growth','spark','GEO, AEO & AIO','Be the answer when people ask ChatGPT, Gemini, Perplexity and Google AI.',array['Structured data and schema','Answer-ready content and FAQs','AI visibility tracking']::text[],array['GEO','AEO','AIO','llms.txt']::text[],'Brands that want to be cited by AI',14),
('growth','grow','Paid Ads','Ad campaigns on the platforms where your customers already are.',array['Google Ads and Meta Ads','ChatGPT Ads','Tracking and ROI reports']::text[],array['Google Ads','Meta Ads','ChatGPT Ads']::text[],'Businesses that want fast, measurable leads',15),
('growth','share','Organic Growth','Build an audience and steady inbound leads without paying per click.',array['Social media management','Content calendar and creatives','Community and engagement']::text[],array['Social','Content','Brand']::text[],'Brands building long-term demand',16);
end if; end $$;


insert into public.site_settings (key, value)
select k, to_jsonb(v) from (values
 ('phone','+92 314 5943481'),('whatsapp','923117434547'),('whatsapp_text','Hi, I''m interested in a free AI audit call.'),
 ('email',''),('address','164K, K Block, Johar Town, Lahore'),('city_line','Lahore, Punjab, Pakistan'),
 ('map_query','164K, K Block, Johar Town, Lahore Pakistan'),('reply_note','We usually reply the same working day.'),
 ('schedule','3 days a week: two lecture days and one lab day'),('internship','Yes, 1 month on real projects after the classes'),
 ('format','Classes, labs and a final project'),('where','Any of our 4 institutes in Lahore')
) s(k,v) where not exists (select 1 from public.site_settings x where x.key = s.k);
