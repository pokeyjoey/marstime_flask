<script setup>
const groups = [
  {
    title: 'Time on Mars',
    links: [
      ['Wikipedia - Timekeeping on Mars', 'http://en.wikipedia.org/wiki/Timekeeping_on_Mars/'],
      ['NASA - Mars24 Sunclock : Time on Mars', 'http://www.giss.nasa.gov/tools/mars24/'],
      ['NASA - Mars Time Keeping Algorithms', 'http://www.giss.nasa.gov/tools/mars24/help/algorithm.html/'],
      ["Marking Time on Burroughs' Barsoom", 'http://www.erbzine.com/mag16/1630.html'],
    ],
  },
  {
    title: 'Martian Exploration and Settlement',
    links: [
      ['The Mars Society', 'http://www.marssociety.org/'],
      ['The Mars Society - Ohio Chapter', 'http://chapters.marssociety.org/usa/oh/'],
      ['JPL - Mars Exploration Rovers', 'http://mars.nasa.gov/mer/home/'],
      ['JPL - Mars Science Laboratory', 'http://mars.jpl.nasa.gov/msl/'],
    ],
  },
]
</script>

<template>
  <footer>
    <div class="page groups">
      <section v-for="group in groups" :key="group.title">
        <h2>{{ group.title }}</h2>
        <ul>
          <li v-for="[label, href] in group.links" :key="href">
            <a :href="href">{{ label }}</a>
          </li>
        </ul>
      </section>
    </div>
  </footer>
</template>

<style scoped>
footer {
  background: var(--dust-deep);
}

.groups {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: 2rem;
  padding-block: 2.5rem;
}

h2 {
  font-size: 1.2rem;
}

ul {
  display: grid;
  gap: 0.6rem;
  margin: 0.9rem 0 0;
  padding: 0;
  list-style: none;
}
</style>
