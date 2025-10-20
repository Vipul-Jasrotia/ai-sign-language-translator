<template>
  <!-- Container for camera and detection output -->
  <div class="camera-container">
    <!-- Video element to show live camera feed -->
    <video ref="video" autoplay playsinline width="640" height="480"></video>

    <!-- Canvas to draw hand landmarks and overlays -->
    <canvas ref="canvas" width="640" height="480"></canvas>

    <!-- Display the detected gesture name -->
    <p class="output">Detected: {{ detectedGesture }}</p>
  </div>
</template>

<script setup>
/* Import necessary Vue and ML libraries */
import { ref, onMounted } from "vue";                // Vue Composition API methods
import * as handpose from "@tensorflow-models/handpose"; // TensorFlow handpose model
import * as tf from "@tensorflow/tfjs";              // TensorFlow.js core library
import * as fp from "fingerpose";                    // Fingerpose for gesture recognition
import { knownGestures } from "../utils/gestures";   // Import all predefined gestures

/* -------------------- REFS AND STATE -------------------- */
const video = ref(null);             // Reference to video element
const canvas = ref(null);            // Reference to canvas element
const detectedGesture = ref("None"); // Holds the currently detected gesture name

let lastGesture = null;              // Stores last detected gesture
let repeatCount = 0;                 // Counts how many times same gesture detected consecutively
const repeatThreshold = 3;           // Must detect same gesture 3 times to confirm detection

/* -------------------- LIFECYCLE HOOK -------------------- */
onMounted(async () => {
  // Get drawing context of canvas for drawing landmarks
  const ctx = canvas.value.getContext("2d");

  /* ---------- FUNCTION: Setup Camera ---------- */
  async function setupCamera() {
    try {
      // Request permission for webcam video
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });

      // Assign camera stream to video element
      video.value.srcObject = stream;

      // Wait until video metadata is loaded before continuing
      await new Promise((resolve) => (video.value.onloadedmetadata = resolve));

      console.log("Camera ready");
    } catch (err) {
      // Handle error if camera access is denied or unavailable
      console.error("Camera access error:", err);
    }
  }

  // Initialize the camera
  await setupCamera();

  /* ---------- Load Handpose Model ---------- */
  const model = await handpose.load(); // Load the TensorFlow handpose model
  console.log("✅ Handpose model loaded");

  /* ---------- Create Gesture Estimator ---------- */
  const GE = new fp.GestureEstimator(knownGestures); // Initialize Fingerpose with all known gestures

  /* ---------- FUNCTION: Detect Hands ---------- */
  async function detectHands() {
    // Get hand predictions from the video feed
    const predictions = await model.estimateHands(video.value);

    // Clear previous drawings on the canvas
    ctx.clearRect(0, 0, canvas.value.width, canvas.value.height);

    // If at least one hand is detected
    if (predictions.length > 0) {
      // Estimate gestures based on hand landmarks
      const est = GE.estimate(predictions[0].landmarks, 8.5);

      // If gestures were recognized with sufficient confidence
      if (est.gestures?.length > 0) {
        // Find gesture with highest confidence value
        const result = est.gestures.reduce((p, c) =>
          p.confidence > c.confidence ? p : c
        );

        // Extract gesture name
        const gestureName = result.name;

        /* ---- Prevent random flickering ----
           Only confirm gesture if repeated multiple frames consecutively */
        if (gestureName === lastGesture) {
          repeatCount++; // Increment repeat count
        } else {
          repeatCount = 1; // Reset count if new gesture appears
          lastGesture = gestureName;
        }

        // Confirm gesture only after threshold
        if (repeatCount === repeatThreshold) {
          detectedGesture.value = gestureName; // Update UI
          console.log("🖐 Detected gesture:", gestureName);

          // Speak detected gesture name (text-to-speech)
          const utterance = new SpeechSynthesisUtterance(gestureName);
          speechSynthesis.speak(utterance);
        }
      }
    } else {
      // If no hand detected, reset counters
      lastGesture = null;
      repeatCount = 0;
    }

    // Call detectHands again continuously (loop)
    requestAnimationFrame(detectHands);
  }

  // Start continuous hand detection
  detectHands();
});
</script>

<style scoped>
/* -------------- STYLING -------------- */
.camera-container {
  display: flex;                  /* Arrange items in column */
  flex-direction: column;
  align-items: center;            /* Center align elements horizontally */
  gap: 10px;                      /* Space between elements */
}

/* Optional styling for video and canvas borders */
/*
video,
canvas {
  border-radius: 10px;            // Rounded corners
  border: 2px solid #ccc;         // Light gray border
}
*/

/* Style for output text showing detected gesture */
.output {
  font-size: 1.2rem;              /* Medium-large text */
  font-weight: bold;              /* Bold font for visibility */
  margin-top: -410px;             /* Moves text upward to overlay on camera feed */
}
</style>
