<script setup>
</script>

<template>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/calculate">Calculate</RouterLink>
    <RouterLink to="/history">History</RouterLink>
    <RouterLink to="/areogator">Areogator</RouterLink>
  </nav>
  <main>
    <RouterView />
  </main>
</template>
