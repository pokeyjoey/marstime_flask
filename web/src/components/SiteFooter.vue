<script setup>
const groups = [
  {
    title: 'Time on Mars',
    links: [
      ['Wikipedia - Timekeeping on Mars', 'https://en.wikipedia.org/wiki/Timekeeping_on_Mars'],
      ['NASA - Mars24 Sunclock : Time on Mars', 'https://www.giss.nasa.gov/tools/mars24/'],
      ['NASA - Mars Time Keeping Algorithms', 'https://www.giss.nasa.gov/tools/mars24/help/algorithm.html'],
      ["Marking Time on Burroughs' Barsoom", 'https://www.erbzine.com/mag16/1630.html'],
      ['Mars Clock - InterImm', 'https://interimm.org/mars-clock/en/'],
    ],
  },
  {
    title: 'Martian Exploration and Settlement',
    links: [
      ['SpaceX - Mars', 'https://www.spacex.com/humanspaceflight/mars/'],
      ['Rocket Lab - ESCAPADE', 'https://rocketlabcorp.com/missions/escapade/'],
      ['NASA - Mars Exploration Program', 'https://science.nasa.gov/planetary-science/programs/mars-exploration/'],
      ['NASA - Perseverance Rover', 'https://science.nasa.gov/mission/mars-2020-perseverance/'],
      ['The Mars Society', 'https://www.marssociety.org/'],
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
            <a :href="href" target="_blank" rel="noopener noreferrer">{{ label }}</a>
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
