export default defineNuxtRouteMiddleware((to) => {
  const auth = useState<boolean>('auth', () => false)
  const protectedRoutes = ['/dashboard', '/requests', '/profile']
  const isProtected = protectedRoutes.some((p) => to.path.startsWith(p))
  if (isProtected && !auth.value) {
    return navigateTo('/login')
  }
})