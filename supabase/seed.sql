INSERT INTO public.categories
  (name, "order", points_per_set)
VALUES
  ('1ª', 1, 7),
  ('2ª', 2, 6),
  ('3ª', 3, 5),
  ('4ª', 4, 4),
  ('5ª', 5, 3);

INSERT INTO public.seasons (name, start_date)
VALUES ('2024', '2024-09-01'), ('2025', '2025-01-01'), ('2026', '2026-01-01');

INSERT INTO public.months (season_id, month, year)
SELECT s.id, n, extract(year FROM s.start_date)::int
FROM public.seasons s
CROSS JOIN generate_series(1, 12) n
WHERE n NOT IN (7, 8) AND n >= extract(month FROM s.start_date)
ORDER BY s.start_date, n;

INSERT INTO public.tournaments
  (name, description, start_date, img_path, categories, end_date, inscription_end_date, manually_closed)
VALUES 
  ('Primavera 2023', 'El fin de semana del 12 al 14 de mayo, categorías masculinas y femeninas únicas. 15€ por inscripción.', '2023-05-12', NULL, ARRAY['MASC', 'FEM'], '2023-05-14', '2023-05-12', false),
  ('Primavera 2024', 'El fin de semana del 10 al 12 de mayo, categorías masculinas y femeninas únicas. 15€ por inscripción.', '2024-05-10', '10-05-2024.jpeg', ARRAY['MASC', 'FEM'], '2024-05-12', '2024-05-08', false),
  ('Mixto de Invierno 2024', 'El fin de semana del 20 al 22 de diciembre, 15€ por inscripción.', '2024-12-20', '20-12-2024.jpeg', NULL, '2024-12-22', '2024-12-16', false),
  ('Primavera 2025', 'El fin de semana del 9 al 11 de mayo, categorías masculinas y femeninas únicas. 20€ por inscripción y 15€ si eres socio.', '2025-05-09', '09-05-2025.jpeg', ARRAY['MASC', 'FEM'], '2025-05-11', '2025-05-04', false),
  ('Mixto de Otoño 2025', 'El fin de semana del 17 al 19 de octubre, 20€ por inscripción y 15€ si eres socio.', '2025-10-17', '17-10-2025.jpeg', NULL, '2025-10-19', '2025-10-13', false);

INSERT INTO public.members (full_name, nickname, is_active)
VALUES
  ('Alba Seixo Val', 'Albita', true),
  ('Brais Barcia Louro', NULL, true),
  ('Iria Pardo Nogueira', 'Iri', true),
  ('Mateo Veiga Lamas', NULL, true),
  ('Nerea Souto Freire', 'Nere', true),
  ('Xoán Ríos Castro', NULL, true),
  ('Clara Ferreiro Díaz', NULL, true),
  ('Lucas Varela Paz', 'Lu', true),
  ('Uxía Prado Abad', NULL, true),
  ('Marcos Vidal Castro', 'Marquiños', true),
  ('Eva Lago Vilas', NULL, true),
  ('Raúl Cid Otero', 'Rulo', true),
  ('Antía Moure Silva', NULL, true),
  ('Pablo Vilar Corral', 'Pabli', true),
  ('Sabela Fontán Pena', 'Sabe', true),
  ('Hugo Rei Román', NULL, true),
  ('Sara Iglesias Doval', NULL, true),
  ('Lois Castro Marín', 'Loi', true),
  ('Noa Vázquez Novo', NULL, true),
  ('Daniel Pereira Viso', 'Dani', true),
  ('Lara Méndez Freire', NULL, true),
  ('Diego Louro Rey', 'Didi', true),
  ('Alba Vilar Fontes', NULL, true),
  ('André Laxe Soto', NULL, true),
  ('Marta Casal Piñeiro', 'Marti', true),
  ('Adrián Nóvoa Mera', 'Adri', true),
  ('Celia Varela Souto', NULL, true),
  ('Iago Prado Vila', 'Yago', true),
  ('Aroa Pita Ferreiro', NULL, true),
  ('Martín Ledo Seijas', NULL, true),
  ('Sofía Neira Ríos', 'Sofi', true),
  ('Teo Mosquera Vilar', NULL, true),
  ('Carme Sanmartín Lage', 'Carmi', true),
  ('David Vilariño Blanco', NULL, true),
  ('Mariña Souto Coto', NULL, true),
  ('Nicolás Pardo Abad', 'Nico', true),
  ('Olalla Arias Varela', NULL, true),
  ('Brais Camiño Casal', 'Brai', true),
  ('Vera Soto Freire', NULL, true),
  ('Álex Míguez Seoane', NULL, true),
  ('Candela Freire Díaz', 'Cande', true),
  ('Bruno Vila Novoa', NULL, true),
  ('María del Mar Vázquez Soutomaior', 'Mar', true),
  ('Xurxo Fontes Lago', NULL, true),
  ('Elena Paz Corral', 'Ele', true),
  ('Simón Castro Neira', NULL, true),
  ('Julia Doval Rego', NULL, true),
  ('Roque Cid Leiro', 'Roqui', true),
  ('Irene Lamas Pardo', NULL, false),
  ('Tomás Seixo Vidal', 'Tomi', false);

-- Rotate the roster monthly. Leave October through December 2026 for manual draws.
DO $seed$
DECLARE
  period record;
  roster bigint[];
  fixtures jsonb;
  previous_claims text := current_setting('request.jwt.claims', true);
BEGIN
  PERFORM set_config('request.jwt.claims', '{"app_metadata":{"admin":true}}', true);
  SELECT array_agg(id ORDER BY id) INTO roster FROM public.members WHERE is_active;

  FOR period IN
    SELECT id, month, year FROM public.months
    WHERE year < 2026 OR month <= 9
    ORDER BY year, month
  LOOP
    WITH slots AS (
      SELECT c.id AS category_id, (c."order" - 1) * 8 AS offset_index,
        CASE WHEN c."order" = 4 AND period.month % 2 = 0
          THEN 8 + (period.month % 3) * 4 ELSE 8 END AS size
      FROM public.categories c
      WHERE c."order" <> 5 OR period.month % 2 = 1
    ), draws AS (
      SELECT category_id, day_number, court,
        jsonb_agg(roster[1 + (offset_index + 4 * ((court + (day_number - 1) * slot) % (size / 4))
          + slot + period.id * 3) % 46] ORDER BY slot) AS players
      FROM slots
      CROSS JOIN generate_series(1, 2) day_number
      CROSS JOIN generate_series(0, size / 4 - 1) court
      CROSS JOIN generate_series(0, 3) slot
      GROUP BY category_id, day_number, court
    )
    SELECT jsonb_agg(jsonb_build_object(
      'category_id', category_id, 'matchday', day_number, 'players', players
    ) ORDER BY day_number, category_id, court) INTO fixtures FROM draws;

    PERFORM public.generate_month_matches(period.id, fixtures, period.month % 2 = 1);
  END LOOP;
  PERFORM set_config('request.jwt.claims', coalesce(previous_claims, ''), true);
END;
$seed$;

-- June 2026 has only the first matchday scored. September has no scores yet.
WITH played AS (
  SELECT m.id, array_agg(p.player_id ORDER BY p.id) AS players
  FROM public.matches m
  JOIN public.matchdays d ON d.id = m.matchday_id
  JOIN public.months mo ON mo.id = d.month_id
  JOIN public.match_participants p ON p.match_id = m.id
  WHERE mo.year < 2026 OR mo.month < 6 OR (mo.month = 6 AND d."order" = 1)
  GROUP BY m.id
)
INSERT INTO public.sets (
  match_id, "order", pair1_player1_id, pair1_player2_id, pair2_player1_id, pair2_player2_id,
  pair1_score, pair2_score
)
SELECT id, n, players[1], players[n+1], players[CASE WHEN n = 1 THEN 3 ELSE 2 END],
  players[CASE WHEN n = 3 THEN 3 ELSE 4 END],
  CASE WHEN (id + n) % 3 = 0 THEN (id + n) % 5 ELSE 6 END,
  CASE WHEN (id + n) % 3 = 0 THEN 6 ELSE (id * n) % 5 END
FROM played CROSS JOIN generate_series(1, 3) n;

-- Reserve two active members outside the regular draw for substitutions.
WITH replacements AS (
  SELECT min(p.id) AS participant_id, (SELECT max(id) FROM public.members WHERE is_active) AS substitute_id
  FROM public.match_participants p
  JOIN public.sets s ON s.match_id = p.match_id
  WHERE p.match_id % 17 = 0
  GROUP BY p.match_id
)
UPDATE public.match_participants p SET substitute_id = r.substitute_id
FROM replacements r WHERE p.id = r.participant_id;

-- Keep the current season's bonuses open for manual testing.
WITH rankings AS (
  SELECT mo.id AS month_id, a.player_id,
    row_number() OVER (PARTITION BY mo.id, a.category_id
      ORDER BY a.points DESC, a.diff DESC, a.games_for DESC, a.player_id) AS position
  FROM public.months mo
  CROSS JOIN LATERAL public.get_ascensor(mo.id::int) a
  WHERE mo.year < 2026 AND a.category_order > 1
)
INSERT INTO public.bonuses (month_id, player_id, quantity)
SELECT month_id, player_id, 2 FROM rankings WHERE position <= 3;
