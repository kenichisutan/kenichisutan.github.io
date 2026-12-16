import { SECTIONS, sectionOfPath } from '#shared/sections';

export default defineNuxtRouteMiddleware((to) => {
  const section = sectionOfPath(to.path);
  if (!section || SECTIONS[section]) return;

  return abortNavigation(createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true }));
});
