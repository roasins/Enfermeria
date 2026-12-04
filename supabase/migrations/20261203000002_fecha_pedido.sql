-- Fecha del pedido elegible (hora de Chile). Segura de volver a ejecutar; no borra datos.
alter table public.pedidos add column if not exists fecha_pedido date;

-- Pedidos existentes: la fecha de creación convertida a hora de Chile (solo los que aún no tienen fecha).
update public.pedidos
set fecha_pedido = (creado_en at time zone 'America/Santiago')::date
where fecha_pedido is null;

alter table public.pedidos
  alter column fecha_pedido set default ((now() at time zone 'America/Santiago')::date);
alter table public.pedidos alter column fecha_pedido set not null;

create index if not exists pedidos_usuario_fecha_idx on public.pedidos (usuario_id, fecha_pedido desc);
