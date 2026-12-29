// Standalone isolated PostgreSQL integration test. Install @electric-sql/pglite in a temporary prefix and set NODE_PATH to its node_modules. Run node tests/verification.mjs from the repository root. No network or production credentials used.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { PGlite } = require("@electric-sql/pglite"),
  fs = require("fs"),
  a = require("node:assert/strict");
const pg = new PGlite(),
  q = async (s, v = []) => (await pg.query(s, v)).rows;
const [emp, admin, worker] = Array.from({ length: 3 }, () =>
  crypto.randomUUID(),
);
async function login(id) {
  await pg.exec("reset role;set role " + (id ? "authenticated" : "anon"));
  await q(
    "select set_config('qa.id',$1,false),set_config('qa.mail',$2,false)",
    [
      id || "",
      id === admin ? "naimulmushfiq98@gmail.com" : "demo@example.invalid",
    ],
  );
}
let cid;
async function rpc(op, args = {}, id = cid) {
  return (await q("select review_vacancy($1,$2,$3) id", [op, id, args]))[0].id;
}
(async () => {
  await pg.exec(`create role anon;create role authenticated;create schema auth;create schema storage;
create table auth.users(id uuid primary key,email text,raw_user_meta_data jsonb default '{}',email_confirmed_at timestamptz default now());
create table auth.identities(user_id uuid,provider text);
create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('qa.id',true),'')::uuid$$;
create function auth.jwt() returns jsonb language sql stable as $$select jsonb_build_object('email',current_setting('qa.mail',true))$$;
create function public.rls_auto_enable() returns boolean language sql as $$select true$$;
create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);
create table storage.objects(bucket_id text,name text,owner_id text);
create function storage.foldername(text) returns text[] language sql as $$select string_to_array($1,'/')$$;
grant usage on schema auth,storage to anon,authenticated;
alter table storage.objects enable row level security;grant all on storage.objects to authenticated;`);
  for (const f of fs.readdirSync("supabase/migrations").sort())
    await pg.exec(fs.readFileSync("supabase/migrations/" + f, "utf8"));
  for (const id of [emp, admin, worker]) {
    await q("insert into auth.users(id,email) values($1,$2)", [
      id,
      id + "@example.invalid",
    ]);
    await q("insert into auth.identities values($1,'google')", [id]);
  }
  await login(worker);
  await q("select finish_google_profile('worker','Example','',true)");
  await q(
    "update worker_profiles set current_role_title='Electrician',desired_roles=array['Welder'],skills=array['Electrical wiring'],discoverable=true,consented_at=now(),public_preview_at=now()",
  );
  await login();
  a.equal(
    (await q("select * from browse_worker_previews()"))[0].labels[0],
    "Electrician",
  );
  await login(worker);
  await q("update worker_profiles set current_role_title='Custom trade'");
  await login();
  a.equal(
    (await q("select * from browse_worker_previews()"))[0].labels[0],
    "Worker",
  );
  await login(emp);
  await q("select finish_google_profile('employer','Company','Malaysia',true)");
  await a.rejects(rpc("draft"), /notice/);
  await rpc("accept", { version: "2026-12-v1" });
  cid = await rpc("draft", { title: "Test" });
  await a.rejects(q("insert into jobs default values"), /permission/);
  const d = {
    title: "Electrician",
    employer_name: "Test",
    category: "Other",
    country: "Malaysia",
    location: "Test",
    description: "Install electrical equipment in a new workshop facility",
    salary_currency: "MYR",
    salary_period: "month",
    positions: 1,
    employment_type: "Full-time",
    requirements: [],
    accommodation: "",
    application_instructions: "",
  };
  await a.rejects(rpc("submit", d), /Attach/);
  async function attach(kind, expiry) {
    const path = emp + "/" + crypto.randomUUID() + ".pdf";
    await q(
      "insert into storage.objects values('recruitment-evidence',$1,$2)",
      [path, emp],
    );
    await rpc("attach", { kind, path, filename: "test.pdf", expiry });
    return (await q("select id from vacancy_files where path=$1", [path]))[0]
      .id;
  }
  const reg = await attach("Company registration"),
    bad = await attach("Demand letter", "2020-01-01");
  await a.rejects(rpc("submit", d), /expired/);
  await rpc("remove", { file: bad });
  const dl = await attach("Demand letter");
  await rpc("submit", d);
  await a.rejects(rpc("approve"), /Independent/);
  await login(worker);
  for (const t of [
    "vacancy_cases",
    "vacancy_files",
    "storage.objects",
    "verification_events",
  ])
    a.equal((await q("select * from " + t)).length, 0);
  await login(admin);
  await rpc("reject_file", { file: dl, note: "Replace" });
  await rpc("changes", { note: "Replace" });
  await login(emp);
  await a.rejects(rpc("submit", d), /rejected/);
  await rpc("remove", { file: dl });
  const good = await attach("Demand letter");
  await rpc("submit", d);
  await login(admin);
  await a.rejects(rpc("approve"), /Verify/);
  await q("update employer_reviews set status='approved'");
  await a.rejects(rpc("approve"), /Approve every/);
  for (const file of [reg, good]) await rpc("approve_file", { file });
  await rpc("approve", { checked: "on" });
  await login();
  const job = (await q("select * from jobs"))[0];
  a.equal(job.title, d.title);
  await login(worker);
  await q(
    "insert into job_reports(job_id,reporter_id,reason,details) values($1,$2,'suspicious','QA advance payment report')",
    [job.id, worker],
  );
  await q("insert into applications(job_id,candidate_id) values($1,$2)", [
    job.id,
    worker,
  ]);
  await login(emp);
  await q("update applications set status='shortlisted'");
  await q(
    "insert into introduction_requests(job_id,employer_id,candidate_id,message) values($1,$2,$3,'Discuss the role')",
    [job.id, emp, worker],
  );
  await login(worker);
  await q(
    "update introduction_requests set worker_consent=true,worker_consented_at=now()",
  );
  a.equal(
    (await q("select status from applications"))[0].status,
    "shortlisted",
  );
  await login(admin);
  a.equal((await q("select count(*)::int as n from job_reports"))[0].n, 1);
  await q("update introduction_requests set team_status='complete'");
  await rpc("suspend", { note: "Test suspension" });
  await login(emp);
  await a.rejects(q("update jobs set status='open'"), /row-level/);
  cid = await rpc("draft", {}, null);
  await rpc("reuse", { file: reg });
  await attach("Demand letter");
  await rpc("submit", d);
  await login(admin);
  await rpc("rejected", { note: "Test rejection" });
  console.log(
    "PASS",
    await q("select stage from vacancy_cases"),
    await q("select count(*) from verification_events"),
  );
  await q(
    "select finish_google_profile('employer','QA Admin','Bangladesh',true)",
  );
  await rpc("accept", { version: "2026-12-v1" });
  cid = await rpc("draft", {}, null);
  await a.rejects(rpc("approve", { checked: "on" }), /Independent/);
  await pg.close();
})().catch((e) => {
  console.log(e.message, e.where, e.stack.slice(-350));
  process.exitCode = 1;
});
