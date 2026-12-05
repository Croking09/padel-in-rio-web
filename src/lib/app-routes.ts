const segments = {
  ADMIN: "admin",
  AUTH: "auth",
  ASSOCIATION: "asociacion",
  TEAM: "equipo",
  TOURNAMENTS: "torneos",
  LEAGUE: "liga",
  COOKIE_POLICY: "politica-de-cookies",
  LEAGUE_LADDER: "ascensor",
  LEAGUE_STANDINGS: "clasificacion",
  MATCHES: "partidos",
  MATCH_RESULTS: "resultados",
  LEAGUE_RULES: "reglamento",
  MEMBERS: "socios",
  CREATE_TOURNAMENT: "create-torneo",
  TOURNAMENT_REGISTRATION: "inscripcion",
  TOURNAMENT_REGISTRATIONS: "inscripciones",
  SEASONS: "temporadas",
  ASSIGNMENTS: "asignacion",
  MATCH_GENERATOR: "generador",
  MATCHES_PDF: "matches-pdf",
  LOGIN: "login",
  SIGN_UP: "sign-up",
  SIGN_UP_SUCCESS: "sign-up-success",
  FORGOT_PASSWORD: "forgot-password",
  UPDATE_PASSWORD: "update-password",
  AUTH_CALLBACK: "callback",
  AUTH_ERROR: "error",
  SITEMAP: "sitemap.xml",
} as const;

export const appRoutes = {
  HOME: "/",
  COOKIE_POLICY: `/${segments.COOKIE_POLICY}`,
  ASSOCIATION: `/${segments.ASSOCIATION}`,
  TEAM: `/${segments.TEAM}`,
  TOURNAMENTS: `/${segments.TOURNAMENTS}`,
  LEAGUE: `/${segments.LEAGUE}`,
  LEAGUE_LADDER: `/${segments.LEAGUE}/${segments.LEAGUE_LADDER}`,
  LEAGUE_STANDINGS: `/${segments.LEAGUE}/${segments.LEAGUE_STANDINGS}`,
  LEAGUE_MATCHES: `/${segments.LEAGUE}/${segments.MATCHES}`,
  LEAGUE_RULES: `/${segments.LEAGUE}/${segments.LEAGUE_RULES}`,
  ADMIN_PREFIX: `/${segments.ADMIN}`,
  ADMIN_ASSOCIATION: `/${segments.ADMIN}/${segments.ASSOCIATION}`,
  ADMIN_MEMBERS: `/${segments.ADMIN}/${segments.ASSOCIATION}/${segments.MEMBERS}`,
  ADMIN_TEAM: `/${segments.ADMIN}/${segments.TEAM}`,
  ADMIN_TOURNAMENTS: `/${segments.ADMIN}/${segments.TOURNAMENTS}`,
  ADMIN_CREATE_TOURNAMENT: `/${segments.ADMIN}/${segments.TOURNAMENTS}/${segments.CREATE_TOURNAMENT}`,
  ADMIN_LEAGUE: `/${segments.ADMIN}/${segments.LEAGUE}`,
  ADMIN_SEASONS: `/${segments.ADMIN}/${segments.LEAGUE}/${segments.SEASONS}`,
  ADMIN_ASSIGNMENTS: `/${segments.ADMIN}/${segments.LEAGUE}/${segments.ASSIGNMENTS}`,
  ADMIN_MATCH_GENERATOR: `/${segments.ADMIN}/${segments.LEAGUE}/${segments.MATCH_GENERATOR}`,
  ADMIN_MATCHES_PDF: `/${segments.ADMIN}/${segments.LEAGUE}/${segments.MATCH_GENERATOR}/${segments.MATCHES_PDF}`,
  AUTH_LOGIN: `/${segments.AUTH}/${segments.LOGIN}`,
  AUTH_SIGN_UP: `/${segments.AUTH}/${segments.SIGN_UP}`,
  AUTH_SIGN_UP_SUCCESS: `/${segments.AUTH}/${segments.SIGN_UP_SUCCESS}`,
  AUTH_FORGOT_PASSWORD: `/${segments.AUTH}/${segments.FORGOT_PASSWORD}`,
  AUTH_UPDATE_PASSWORD: `/${segments.AUTH}/${segments.UPDATE_PASSWORD}`,
  AUTH_CALLBACK: `/${segments.AUTH}/${segments.AUTH_CALLBACK}`,
  AUTH_ERROR: `/${segments.AUTH}/${segments.AUTH_ERROR}`,
  SITEMAP: `/${segments.SITEMAP}`,
  TOURNAMENT_REGISTRATION_SUFFIX: `/${segments.TOURNAMENT_REGISTRATION}`,
  tournamentMatches(tournamentId: number): string {
    return `${appRoutes.TOURNAMENTS}/${tournamentId}/${segments.MATCHES}`;
  },
  tournamentRegistration(tournamentId: number): string {
    return `${appRoutes.TOURNAMENTS}/${tournamentId}/${segments.TOURNAMENT_REGISTRATION}`;
  },
  adminTournamentRegistrations(tournamentId: number): string {
    return `${appRoutes.ADMIN_TOURNAMENTS}/${tournamentId}/${segments.TOURNAMENT_REGISTRATIONS}`;
  },
  leagueMatchResults(matchId: number): string {
    return `${appRoutes.LEAGUE_MATCHES}/${matchId}/${segments.MATCH_RESULTS}`;
  },
  adminLeagueMatchResults(matchId: number): string {
    return `${appRoutes.ADMIN_LEAGUE}/${segments.MATCHES}/${matchId}/${segments.MATCH_RESULTS}`;
  },
} as const;
