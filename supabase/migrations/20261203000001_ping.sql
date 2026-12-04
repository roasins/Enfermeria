-- Keep-alive: función mínima que el cron del Worker llama a diario para que el proyecto no se pause.
create or replace function public.ping()
returns timestamptz
language sql
stable
as $$ select now(); $$;

grant execute on function public.ping() to anon;
