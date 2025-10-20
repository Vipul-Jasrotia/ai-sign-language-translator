<template>
  <!-- Main container for displaying detected gesture text -->
  <div class="translation">
    <!-- Title heading -->
    <h2>Detected Gesture:</h2>

    <!-- Paragraph to show the detected text or a waiting message if nothing is detected -->
    <p>{{ detectedText || "Waiting for input..." }}</p>
  </div>
</template>

<script setup>
/* Import the 'ref' function from Vue Composition API */
import { ref } from "vue";

/* Create a reactive variable to store the detected gesture text */
const detectedText = ref("");
// Initially empty; will be updated dynamically when a gesture is recognized
</script>

<style scoped>
/* Style for the translation container */
.translation {
  text-align: center;  /* Center align all text elements */
  margin-top: 20px;    /* Add spacing from the top */
  font-size: 1.5rem;   /* Increase font size for visibility */
}
</style>
