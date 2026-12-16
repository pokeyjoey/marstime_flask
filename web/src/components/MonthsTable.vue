<script setup>
import { months } from '../data/months.js'
</script>

<template>
  <table>
    <thead>
      <tr>
        <th scope="col">Month</th>
        <th scope="col">Sols</th>
        <th scope="col">Begins on Sol</th>
        <th scope="col">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="month in months" :key="month.name">
        <th scope="row">{{ month.name }}</th>
        <td>{{ month.sols }}</td>
        <td>{{ month.firstSol }}</td>
        <td>{{ month.note }}</td>
      </tr>
    </tbody>
  </table>
</template>
