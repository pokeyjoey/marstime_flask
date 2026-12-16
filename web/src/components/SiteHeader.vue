<template>
  <header class="on-dark">
    <div class="page bar">
      <RouterLink to="/" class="brand">A Calendar for Mars</RouterLink>
      <nav aria-label="Main">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/calculate">Calculate</RouterLink>
        <RouterLink to="/history">History</RouterLink>
        <RouterLink to="/areogator">Areogator</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
header {
  background: var(--iron);
  color: var(--dust);
}

.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0 2rem;
  padding-block: 0.75rem;
}

a {
  color: inherit;
  text-decoration: none;
}

.brand {
  font-family: var(--serif);
  font-size: 1.25rem;
}

nav {
  display: flex;
  gap: clamp(1rem, 4vw, 1.75rem);
}

nav a {
  padding-block: 0.6rem;
  border-bottom: 2px solid transparent;
  font-size: 0.95rem;
}

nav a:hover {
  border-color: var(--butterscotch);
}

nav a.router-link-exact-active {
  border-color: var(--sunset-light);
}
</style>
