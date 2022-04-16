<template>
  <div v-if="verdict == 'GREEN'" class="form-check form-check-custom form-check-solid form-check-success" style="display:inline-flex">
      <input class="form-check-input" :class="{ 'h-40px': large == 1, 'w-40px': large == 1 }" type="radio" value="" id="flexRadioChecked" checked="checked" readonly />
  </div>
  <div v-if="verdict == 'ORANGE'" class="form-check form-check-custom form-check-solid form-check-warning" style="display:inline-flex">
      <input class="form-check-input" :class="{ 'h-40px': large == 1, 'w-40px': large == 1 }" type="radio" value="" id="flexRadioChecked" checked="checked" readonly />
  </div>
  <div v-if="verdict == 'RED'" class="form-check form-check-custom form-check-solid form-check-danger" style="display:inline-flex">
      <input class="form-check-input" :class="{ 'h-40px': large == 1, 'w-40px': large == 1 }" type="radio" value="" id="flexRadioChecked" checked="checked" readonly />
  </div>
  <div v-if="verdict == 'UNKNOWN'" class="form-check form-check-custom form-check-solid form-check-secondary" style="display:inline-flex"
    data-bs-toggle="tooltip" data-bs-custom-class="tooltip-dark" data-bs-placement="bottom" title="This is an upcoming feature! Check back soon."
  >
      <input class="form-check-input" :class="{ 'h-40px': large == 1, 'w-40px': large == 1 }" type="radio" value="" id="flexRadioChecked" checked="checked" readonly />
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import * as bootstrap from "bootstrap";


export default defineComponent({
  name: "Ampel",
  props: {
    verdict: { type: String },
    large: { type: Boolean },
  },
  components: {},
  mounted() {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
      return new bootstrap.Tooltip(tooltipTriggerEl)
    })
  }
});
</script>
